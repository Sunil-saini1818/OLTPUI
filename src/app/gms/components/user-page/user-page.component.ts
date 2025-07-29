import { Component } from '@angular/core';
import { UserPageService } from '../../services/user-page.service';
@Component({
  selector: 'app-user-page',
  templateUrl: './user-page.component.html',
  styleUrls: ['./user-page.component.css']
})
export class UserPageComponent {
cid = '';
  grievance: any = null;
  descriptions: any[] = [];
  action: any = null;
  newReminder = 0;
  statusMessage = '';

  constructor(private grievanceService: UserPageService) {}

  fetchDetails() {
    this.statusMessage = '';
    this.grievanceService.getGrievanceByCid(this.cid).subscribe(data => {
      this.grievance = data;

      this.grievanceService.getDescriptionsByCid(this.cid).subscribe(desc => {
        this.descriptions = desc;
      });

      this.grievanceService.getActionByCno(this.cid).subscribe(act => {
        this.action = act;
      });
    });
  }

  updateReminderValue() {
    this.grievanceService.updateReminder(this.cid, this.newReminder).subscribe(res => {
      this.statusMessage = 'Reminder updated successfully!';
    });
  }
}