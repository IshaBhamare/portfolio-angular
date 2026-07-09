using System.ComponentModel.DataAnnotations;
using System.Net;
using System.Net.Mail;
using Portfolio.ContactApi.Models;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngularDev", policy =>
    {
        policy
            .WithOrigins("http://localhost:4200", "https://localhost:4200", "http://127.0.0.1:4200")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

var app = builder.Build();

app.UseCors("AllowAngularDev");

app.MapPost("/api/contact", async (ContactRequest request, IConfiguration configuration) =>
{
    var validationErrors = Validate(request);
    if (validationErrors.Count > 0)
    {
        return Results.ValidationProblem(validationErrors);
    }

    var smtpHost = configuration["Smtp:Host"];
    var smtpPort = int.TryParse(configuration["Smtp:Port"], out var port) ? port : 587;
    var smtpUser = configuration["Smtp:Username"];
    var smtpPassword = configuration["Smtp:Password"];
    var enableSsl = bool.TryParse(configuration["Smtp:EnableSsl"], out var ssl) ? ssl : true;
    var toAddress = configuration["Smtp:ToEmail"];
    var fromAddress = configuration["Smtp:FromEmail"] ?? smtpUser;

    if (string.IsNullOrWhiteSpace(smtpHost) ||
        string.IsNullOrWhiteSpace(smtpUser) ||
        string.IsNullOrWhiteSpace(smtpPassword) ||
        string.IsNullOrWhiteSpace(toAddress) ||
        string.IsNullOrWhiteSpace(fromAddress))
    {
        return Results.Problem(
            title: "SMTP configuration is incomplete",
            detail: "Set Smtp settings in appsettings.Development.json before sending messages.",
            statusCode: StatusCodes.Status500InternalServerError);
    }

    var mailMessage = new MailMessage
    {
        From = new MailAddress(fromAddress),
        Subject = $"Portfolio Contact: {request.Subject}",
        Body = $"Name: {request.Name}{Environment.NewLine}" +
               $"Email: {request.Email}{Environment.NewLine}" +
               $"Subject: {request.Subject}{Environment.NewLine}{Environment.NewLine}" +
               $"Message:{Environment.NewLine}{request.Message}",
        IsBodyHtml = false
    };

    mailMessage.To.Add(toAddress);
    mailMessage.ReplyToList.Add(new MailAddress(request.Email));

    using var smtpClient = new SmtpClient(smtpHost, smtpPort)
    {
        Credentials = new NetworkCredential(smtpUser, smtpPassword),
        EnableSsl = enableSsl
    };

    try
    {
        await smtpClient.SendMailAsync(mailMessage);
        return Results.Ok();
    }
    catch (Exception ex)
    {
        return Results.Problem(
            title: "Failed to send email",
            detail: ex.Message,
            statusCode: StatusCodes.Status500InternalServerError);
    }
});

app.Run();

static Dictionary<string, string[]> Validate(ContactRequest request)
{
    var errors = new Dictionary<string, string[]>();

    if (string.IsNullOrWhiteSpace(request.Name) || request.Name.Length > 100)
    {
        errors["name"] = ["Name is required and must be 100 characters or fewer."];
    }

    var emailAttribute = new EmailAddressAttribute();
    if (string.IsNullOrWhiteSpace(request.Email) || request.Email.Length > 255 || !emailAttribute.IsValid(request.Email))
    {
        errors["email"] = ["A valid email is required and must be 255 characters or fewer."];
    }

    if (string.IsNullOrWhiteSpace(request.Subject) || request.Subject.Length > 200)
    {
        errors["subject"] = ["Subject is required and must be 200 characters or fewer."];
    }

    if (string.IsNullOrWhiteSpace(request.Message) || request.Message.Length > 2000)
    {
        errors["message"] = ["Message is required and must be 2000 characters or fewer."];
    }

    return errors;
}
