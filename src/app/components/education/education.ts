import { Component } from '@angular/core';

interface EducationItem {
  degree: string;
  university: string;
  year: string;
  grade: string;
}

@Component({
  selector: 'app-education',
  standalone: false,
  templateUrl: './education.html',
  styleUrl: './education.scss',
})
export class Education {
  educations: EducationItem[] = [
    {
      degree: 'B.Tech in Computer Engineering',
      university: 'RCPIT, Shirpur, Dhule',
      year: '2020 - 2024',
      grade: '8.0 CGPA',
    },
    {
      degree: 'Higher Secondary (XII)',
      university: 'Maharashtra State Board',
      year: '2019 - 2020',
      grade: '69%',
    },
  ];
}
