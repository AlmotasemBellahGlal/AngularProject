import { Component } from '@angular/core';
import {
  FormGroup,
  FormControl,
  Validators,
  ReactiveFormsModule,
  AbstractControl,
  ValidationErrors
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../Services/auth';
import { NotificationService } from '../../Services/notification';
import { LoadingService } from '../../Services/loading';

function passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
  const password = control.get('password')?.value;
  const confirmPassword = control.get('confirmPassword')?.value;
  return password !== confirmPassword ? { passwordMismatch: true } : null;
}

@Component({
  selector: 'app-sign-up',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './sign-up.html',
  styleUrl: './sign-up.css'
})
export class SignUp {
  errorMessage: string = '';

  constructor(
    private router: Router,
    private authService: AuthService,
    private notificationService: NotificationService,
    private loadingService: LoadingService
  ) {}

  signupForm = new FormGroup(
    {
      fullName: new FormControl('', [
        Validators.required,
        Validators.minLength(3)
      ]),
      email: new FormControl('', [
        Validators.required,
        Validators.email
      ]),
      password: new FormControl('', [
        Validators.required,
        Validators.minLength(6)
      ]),
      confirmPassword: new FormControl('', [Validators.required])
    },
    { validators: passwordMatchValidator }
  );

  get f() {
    return this.signupForm.controls;
  }

  register() {
    if (this.signupForm.invalid) {
      this.signupForm.markAllAsTouched();
      return;
    }

    this.errorMessage = '';
    this.loadingService.show();

    // Don't persist confirmPassword to the server
    const { confirmPassword, ...userData } = this.signupForm.value as any;

    this.authService.signup(userData).subscribe({
      next: () => {
        this.loadingService.hide();
        this.notificationService.show('Account created successfully! Please login. 🎉');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        this.loadingService.hide();
        this.errorMessage = 'Registration failed. Please try again.';
        console.error(err);
      }
    });
  }
}
