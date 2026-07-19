import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../Services/auth';
import { LoadingService } from '../../Services/loading';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  email: string = '';
  password: string = '';
  errorMessage: string = '';

  constructor(
    private router: Router,
    private authService: AuthService,
    private loadingService: LoadingService
  ) {}

  login() {
    this.errorMessage = '';
    this.loadingService.show();

    this.authService.login(this.email).subscribe({
      next: (users: any) => {
        this.loadingService.hide();
        if (users.length > 0 && users[0].password === this.password) {
          localStorage.setItem('currentUser', JSON.stringify(users[0]));
          this.router.navigate(['/home']);
        } else {
          this.errorMessage = 'Invalid email or password. Please try again.';
        }
      },
      error: () => {
        this.loadingService.hide();
        this.errorMessage = 'Unable to connect. Please check if the server is running.';
      }
    });
  }
}
