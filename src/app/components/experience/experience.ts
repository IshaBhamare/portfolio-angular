import { Component } from '@angular/core';

interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  responsibilities: string[];
}

@Component({
  selector: 'app-experience',
  standalone: false,
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
})
export class Experience {
  experiences: ExperienceItem[] = [
    {
      role: 'Junior Programmer Analyst',
      company: 'Rheal Software Pvt Ltd',
      duration: 'Feb 2024 - Present',
      responsibilities: [
        'Developed and maintained enterprise-grade web applications using Angular (v17+) and .NET 8 Web API in production environments.',
        'Designed and implemented RESTful APIs with CRUD operations, integrating Angular applications with secure JWT-based authentication and role-based authorization.',
        'Built responsive and reusable Angular components using Reactive Forms, Angular Material, Routing, and Lazy Loading to improve maintainability and user experience.',
        'Integrated Microsoft Graph API with OAuth 2.0 and Azure AD authentication to automate Outlook draft creation with attachment support.',
        'Diagnosed and resolved production issues, implemented feature enhancements, and participated in code reviews to maintain application stability.',
        'Collaborated with cross-functional teams using Git and Azure DevOps to deliver high-quality features within Agile development cycles.',
      ],
    },
  ];
}
