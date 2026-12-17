import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth';



@Component({
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {

  errorMessage = '';

  loginForm = new FormGroup({
    username: new FormControl('', Validators.required),
    password: new FormControl('', Validators.required)
  });

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  login() {

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.authService.login(this.loginForm.value).subscribe({

      next: (response) => {

        console.log('Login Response:', response);

        if (response.status === 200 && response.data) {

          // Save JWT token
          // Save JWT token
          localStorage.setItem('token', response.data);

          // Update global login status
          this.authService.setLoggedIn(true);

          // Navigate to Home
          this.router.navigate(['/']);

          

        } else {
          this.errorMessage = 'Invalid login credentials';
        }
      },

      error: (error) => {
        console.error('Login Error:', error);
        this.errorMessage = 'Invalid username or password';
      }

    });

  }
}
