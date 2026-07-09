import { Component } from '@angular/core';

interface ProjectItem {
  title: string;
  description: string;
  techStack: string[];
  imageUrl?: string;
  liveUrl?: string;
  githubUrl?: string;
}

@Component({
  selector: 'app-projects',
  standalone: false,
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  filter = 'All';

  projects: ProjectItem[] = [
    {
      title: 'CRF View',
      description:
        'Enterprise-level internal web application developed for CRF Solutions to manage lien policies, client records, and workflow operations. The system streamlines lien processing, validation, and data management for internal users with secure role-based access.',
      techStack: ['HTML', 'CSS', 'JavaScript', 'JQuery', 'AJAX', 'ASP.NET MVC', 'SQL Server', '.NET Core', 'Microsoft Graph API','LINQ','Entity Framework', 'Microsoft SQL Server'],
      imageUrl: 'projects/crfview-login.png',
      liveUrl: 'https://crfview.com/',
      githubUrl: '#',
    },
    {
      title: 'CRF Client View',
      description:
        'Developed a secure enterprise web application for CRF Solutions to manage and track lien and rental policies related to construction projects.The system enables users to collect, validate, and manage policy records, dynamic report generation functionality (PDF/Excel), and streamline workflow operations through a modern, responsive interface.',
      techStack: ['Angular', '.NET Core', 'TypeScript', 'SQL Server', 'Dapper', 'Javascript', 'HTML', 'CSS', 'Bootsrap', 'Microsoft SQL Server'],
      imageUrl: 'projects/crfClientview.png',
      liveUrl: 'https://crfview.crf-solutions.com/ClientView/#/auth/login',
      githubUrl: '#',
    }

    // {
    //   title: 'Healthcare Portal',
    //   description:
    //     'Patient management system with appointment scheduling, medical records, and doctor dashboard. HIPAA-compliant with role-based access control.',
    //   techStack: ['Angular', '.NET Core', 'TypeScript', 'SQL Server'],
    //   imageUrl: 'projects/crfview-login.png',
    //   githubUrl: '#',
    // },
  ];

  allTechs: string[] = this.buildTechFilters();
  filteredProjects: ProjectItem[] = [...this.projects];

  setFilter(tech: string): void {
    this.filter = tech;
    this.filteredProjects =
      tech === 'All'
        ? [...this.projects]
        : this.projects.filter((project) => project.techStack.includes(tech));
  }

  private buildTechFilters(): string[] {
    const techSet = new Set<string>();
    this.projects.forEach((project) =>
      project.techStack.forEach((tech) => techSet.add(tech))
    );
    return ['All', ...Array.from(techSet)];
  }
}
