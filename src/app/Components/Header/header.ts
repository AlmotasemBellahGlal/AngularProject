import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  imports: [RouterLink, RouterLinkActive],
  styleUrl: './header.css'
})
export class Header implements OnInit {
  currentUser: any = null;
  isMobileMenuOpen: boolean = false;

  constructor(private router: Router) {}

  ngOnInit() {
    // Refresh user on every navigation (handles login/logout transitions)
    this.router.events
      .pipe(filter(e => e instanceof NavigationEnd))
      .subscribe(() => {
        this.refreshUser();
      });
    this.refreshUser();
  }

  refreshUser() {
    const stored = localStorage.getItem('currentUser');
    this.currentUser = stored ? JSON.parse(stored) : null;
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  closeMobileMenu() {
    this.isMobileMenuOpen = false;
  }

  logout() {
    localStorage.removeItem('currentUser');
    this.currentUser = null;
    this.isMobileMenuOpen = false;
    this.router.navigate(['/login']);
  }
}
