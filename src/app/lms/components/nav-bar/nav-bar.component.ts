import { Component } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
@Component({
  selector: 'app-navbar',
  templateUrl: './nav-bar.component.html',
  styleUrls: ['./nav-bar.component.css']
})
export class NavBarComponent {
  showWelcome: boolean = true;

  constructor(private router: Router) {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        // Show welcome only on the default route (e.g., '/lms' or '/lms/home')
        this.showWelcome = (event.urlAfterRedirects === '/lms' || event.urlAfterRedirects === '/lms/home');
      }
    });
  }
}
    