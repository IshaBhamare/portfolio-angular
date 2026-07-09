import { Component, ChangeDetectorRef } from '@angular/core';
import { profile } from '../../data/profile';

@Component({
  selector: 'app-hero',
  standalone: false,
  templateUrl: './hero.html',
  styleUrls: ['./hero.scss'],
})
export class HeroComponent {
  firstName = profile.firstName;
  lastName = profile.lastName;
  profileImageUrl = `profile/Profile-photo.jpg?v=${Date.now()}`;

  typingTexts = [
    'Full Stack Developer',
    'Clean Architecture Enthusiast',
    'Building Scalable Enterprise Applications',
    'RESTful API & SQL Server',
    'Angular & .NET Core Developer',
  ];
  displayText = '';
  private currentTextIndex = 0;
  private isDeleting = false;
  private typingSpeed = 80;
  private deletingSpeed = 40;
  private pauseTime = 1800;

  constructor(private cdr: ChangeDetectorRef) { }

  ngOnInit() {
    this.typeWriter();
  }

  typeWriter() {
    const currentFullText = this.typingTexts[this.currentTextIndex];

    if (this.isDeleting) {
      this.displayText = currentFullText.substring(0, this.displayText.length - 1);
    } else {
      this.displayText = currentFullText.substring(0, this.displayText.length + 1);
    }

    // Force Change Detection
    this.cdr.detectChanges();

    let typeSpeed = this.typingSpeed;

    if (this.isDeleting) {
      typeSpeed = this.deletingSpeed;
    }

    if (!this.isDeleting && this.displayText === currentFullText) {
      typeSpeed = this.pauseTime;
      this.isDeleting = true;
    } else if (this.isDeleting && this.displayText === '') {
      this.isDeleting = false;
      this.currentTextIndex = (this.currentTextIndex + 1) % this.typingTexts.length;
      typeSpeed = 500;
    }

    setTimeout(() => this.typeWriter(), typeSpeed);
  }

  scrollToProjects() {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  }

  scrollToContact() {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }
}

