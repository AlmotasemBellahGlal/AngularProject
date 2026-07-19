
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';


@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  imports:[RouterLink],
  styleUrl: './header.css',
})
export class Header {
 constructor(private router: Router){}

get currentUser(){

  return JSON.parse(
    localStorage.getItem('currentUser') || 'null'
  );

}

logout(){

  localStorage.removeItem('currentUser');

  this.router.navigate(['/login']);

}

}