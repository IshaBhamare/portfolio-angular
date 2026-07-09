import { Component } from '@angular/core';

interface CertificationItem {
  name: string;
  organization: string;
  year: string;
  link?: string;
}

@Component({
  selector: 'app-certifications',
  standalone: false,
  templateUrl: './certifications.html',
  styleUrl: './certifications.scss',
})
export class Certifications {
  certifications: CertificationItem[] = [
    {
      name: 'Microsoft Certified: Azure Developer Associate',
      organization: 'Microsoft',
      year: '2023',
      link: '#',
    },
    {
      name: 'Angular - The Complete Guide',
      organization: 'Udemy (Maximilian Schwarzmuller)',
      year: '2022',
      link: '#',
    },
    {
      name: 'C# Advanced Topics',
      organization: 'Pluralsight',
      year: '2022',
      link: '#',
    },
  ];
}
