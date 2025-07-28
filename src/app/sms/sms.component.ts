import { Component } from '@angular/core';

type Section = 'unauth' | 'view' | 'schedule' | 'auth' | 'vehicle' | 'report'|'other';

@Component({
  selector: 'app-sms',
  templateUrl: './sms.component.html',
  styleUrls: ['./sms.component.css']
})
export class SmsComponent {
  isOpen: Record<Section, boolean> = {
    unauth: true,
    view: false,
    schedule: false,
    auth: false,
    vehicle: false,
    report: false,
    other:false,
  };

  toggleSection(section: Section) {
    this.isOpen[section] = !this.isOpen[section];
  }
}
