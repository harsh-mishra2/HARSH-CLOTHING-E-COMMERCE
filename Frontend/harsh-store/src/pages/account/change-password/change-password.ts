import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { AuthService } from '../../../core/services/auth';

@Component({
  selector: 'app-change-password',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './change-password.html',
  styleUrl: './change-password.css'
})
export class ChangePassword {

  passwordForm: FormGroup;

  isSubmitting = false;
  successMessage = '';
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService
  ) {
    this.passwordForm = this.fb.group({
      currentPassword: ['', Validators.required],
      newPassword: ['', [
        Validators.required,
        Validators.minLength(8)
      ]],
      confirmNewPassword: ['', Validators.required]
    });
  }

  changePassword(): void {

    this.successMessage = '';
    this.errorMessage = '';

    if (this.passwordForm.invalid) {
      this.passwordForm.markAllAsTouched();
      return;
    }

    const data = this.passwordForm.value;

    if (data.newPassword !== data.confirmNewPassword) {
      this.errorMessage = 'New passwords do not match.';
      return;
    }

    this.isSubmitting = true;

    this.authService.changePassword(data).subscribe({
      next: (response: any) => {
        this.successMessage =
          response.message || 'Password changed successfully.';

        this.passwordForm.reset();
        this.isSubmitting = false;
      },
      error: (error) => {
        this.errorMessage =
          error.error?.message || 'Unable to change password.';

        this.isSubmitting = false;
      }
    });
  }
}