import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-nav',
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.css']
  
})
export class NavComponent {
/*
 grievanceExpanded = false;
  additionalExpanded = false;

  toggleGrievance() {
    this.grievanceExpanded = !this.grievanceExpanded;
  }

  toggleAdditional() {
    this.additionalExpanded = !this.additionalExpanded;
  }
    */
   
selectedRole = 'admin'; // default role
  showSidebar = false;

  grievanceExpanded = false;
  additionalExpanded = false;

  toggleSidebar() {
    this.showSidebar = !this.showSidebar;
  }

  toggleGrievance() {
    this.grievanceExpanded = !this.grievanceExpanded;
  }

  toggleAdditional() {
    this.additionalExpanded = !this.additionalExpanded;
  }
}