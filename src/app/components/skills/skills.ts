import { Component } from '@angular/core';

interface SkillItem {
  name: string;
  level: number;
}

interface SkillCategory {
  category: string;
  skills: SkillItem[];
}

@Component({
  selector: 'app-skills',
  standalone: false,
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills {
  skillCategories: SkillCategory[] = [
    {
      category: 'Frontend',
      skills: [
        { name: 'Angular 17+', level: 90 },
        { name: 'TypeScript', level: 88 },
        { name: 'JavaScript (ES6+)', level: 90 },
        { name: 'HTML5', level: 92 },
        { name: 'CSS3 / SCSS', level: 90 },
        { name: 'Bootstrap', level: 88 },
        { name: 'Angular Material', level: 85 },
        { name: 'RxJS', level: 80 },
      ],
    },
    {
      category: 'Backend',
      skills: [
        { name: 'C#', level: 90 },
        { name: '.NET 8 / ASP.NET Core', level: 88 },
        { name: 'ASP.NET Web API', level: 90 },
        { name: 'Entity Framework Core', level: 82 },
        { name: 'Dapper', level: 80 },
        { name: 'ADO .NET', level: 80 },
        { name: 'LINQ', level: 85 },
        { name: 'RESTful APIs', level: 90 },
      ],
    },
    {
      category: 'Database',
      skills: [
        { name: 'SQL Server', level: 88 },
        { name: 'Stored Procedures', level: 90 },
        { name: 'Views & Functions', level: 85 },
        { name: 'Query Optimization', level: 75 },
      ],
    },
    {
      category: 'Authentication & Security',
      skills: [
        { name: 'JWT Authentication', level: 85 },
        { name: 'OAuth 2.0', level: 75 },
        { name: 'Azure AD', level: 70 },
        { name: 'RBAC', level: 85 },
        { name: 'Microsoft Graph API', level: 80 },
      ],
    },
    {
      category: 'Tools & DevOps',
      skills: [
        { name: 'Git', level: 90 },
        { name: 'GitHub', level: 88 },
        { name: 'Azure DevOps', level: 80 },
        { name: 'Postman', level: 90 },
        { name: 'Swagger', level: 90 },
        { name: 'Visual Studio', level: 95 },
        { name: 'VS Code', level: 90 },
        { name: 'SourceTree', level: 75 },
      ],
    },
  ];
}
