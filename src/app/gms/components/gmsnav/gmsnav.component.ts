import { Component } from '@angular/core';

@Component({
  selector: 'app-gmsnav',
  templateUrl: './gmsnav.component.html',
  styleUrls: ['./gmsnav.component.css']
})
export class GMSNAVComponent {
 showSidebar = false;

  toggleSidebar(): void {
    this.showSidebar = !this.showSidebar;
  }
}
