import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-hms-admin-nav-bar',
  templateUrl: './hmsadmin-nav-bar.component.html',
  styleUrls: ['./hmsadmin-nav-bar.component.css'],
})
export class HmsAdminNavBarComponent {
  constructor(private router: Router, private route: ActivatedRoute) {}

  navigateTo(path: string): void {
    console.log('Navigating to:', path);
    this.router.navigate([`/hms/${path}`]);
  }
}
