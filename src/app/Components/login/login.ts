import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../Services/auth';


@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  constructor(private router:Router, private authService: AuthService){}
  email:string = '';
  password:string = '';

login(){

  this.authService
      .login(this.email)
      .subscribe({

        next:(users:any)=>{

          if(
            users.length > 0 &&
            users[0].password === this.password
          ){

            localStorage.setItem(
              'currentUser',
              JSON.stringify(users[0])
            );

            this.router.navigate(['/home']);

          }
          else{

            alert('Invalid Email Or Password');

          }

        }

      });

}
}