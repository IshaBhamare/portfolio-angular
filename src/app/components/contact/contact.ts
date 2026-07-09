import { Component, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { ContactService } from '../../services/contact.service';
import { ToastrService } from 'ngx-toastr';

type ContactStatus = 'idle' | 'success' | 'error';

interface ContactItem {
  icon: 'mail' | 'phone' | 'location' | 'linkedin' | 'github';
  label: string;
  href?: string;
}

@Component({
  selector: 'app-contact',
  standalone: false,
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  constructor(private toastr: ToastrService) {}
  private readonly fb = inject(FormBuilder);
  private readonly contactService = inject(ContactService);

  status: ContactStatus = 'idle';
  isSubmitting = false;
  errorMessage = 'Something went wrong. Please try again.';

  contactItems: ContactItem[] = [
    {
      icon: 'mail',
      label: 'ishabhamare19@gmail.com',
      href: 'mailto:ishabhamare19@gmail.com',
    },
    {
      icon: 'phone',
      label: '+91 94033 07478',
      href: 'tel:+919403307478',
    },
    {
      icon: 'location',
      label: 'Pune, India',
    },
    {
      icon: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com',
    },
    {
      icon: 'github',
      label: 'GitHub',
      href: 'https://github.com',
    },
  ];

  contactForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(255)]],
    subject: ['', [Validators.required, Validators.maxLength(200)]],
    message: ['', [Validators.required, Validators.maxLength(2000)]],
  });

  async onSubmit(): Promise<void> {
    if (this.contactForm.invalid || this.isSubmitting) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.status = 'idle';
    this.errorMessage = 'Something went wrong. Please try again.';

    try {
      await firstValueFrom(this.contactService.sendMessage(this.contactForm.getRawValue()));
      this.status = 'success';
      this.contactForm.reset();
    } catch (error) {
      this.errorMessage = this.getErrorMessage(error);
      this.status = 'error';
    } finally {
      this.isSubmitting = false;
      setTimeout(() => {
        this.status = 'idle';
      }, 4000);
    }
  }

  private getErrorMessage(error: unknown): string {
    if (!(error instanceof HttpErrorResponse)) {
      return 'Something went wrong. Please try again.';
    }

    if (error.status === 0) {
      return 'Cannot reach email API. Make sure backend is running on http://localhost:5018.';
    }

    const detail = error.error?.detail;
    if (typeof detail === 'string' && detail.trim().length > 0) {
      return detail;
    }

    const title = error.error?.title;
    if (typeof title === 'string' && title.trim().length > 0) {
      return title;
    }

    const validationErrors = error.error?.errors;
    if (validationErrors && typeof validationErrors === 'object') {
      const firstKey = Object.keys(validationErrors)[0];
      const firstMessage = firstKey ? validationErrors[firstKey]?.[0] : null;
      if (typeof firstMessage === 'string' && firstMessage.trim().length > 0) {
        return firstMessage;
      }
    }

    return 'Something went wrong. Please try again.';
  }

  get nameCtrl() {
    return this.contactForm.controls.name;
  }

  get emailCtrl() {
    return this.contactForm.controls.email;
  }

  get subjectCtrl() {
    return this.contactForm.controls.subject;
  }

  get messageCtrl() {
    return this.contactForm.controls.message;
  }
}
