import { Component } from '@angular/core';
type Section = 'registration' | 'busmemberverification' | 'vehicleverification' | 'Other';
@Component({
  selector: 'app-tms',
  templateUrl: './tms.component.html',
  styleUrls: ['./tms.component.css']
})
export class TmsComponent {
isOpen: Record<Section, boolean> = {
    registration: true,
 busmemberverification: false,
    vehicleverification: false,
    Other: false,

  };

  toggleSection(section: Section) {
    this.isOpen[section] = !this.isOpen[section];
  }
}







