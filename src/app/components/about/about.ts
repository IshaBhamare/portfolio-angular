import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: false,
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class AboutComponent {
  personalInfo = {
    aboutSummary: 'Full Stack Developer with 2+ years of experience building scalable enterprise web applications using .NET Core and Angular. Experienced in designing RESTful APIs, developing responsive user interfaces, integrating third-party services, and optimizing application performance. Passionate about writing clean, maintainable code and delivering reliable, user-focused solutions.',
    location: 'Pune, India',
    careerObjective: 'Seeking challenging opportunities to leverage my expertise in .NET and Angular to build impactful products, while continuously growing as a software engineer and contributing to high-performing teams.',
    resumeUrl: 'resume/Isha_Bhamare-Resume.pdf'
  };
}

