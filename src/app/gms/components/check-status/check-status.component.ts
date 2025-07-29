import { Component } from '@angular/core';
import { CheckStatusService } from '../../services/check-status.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-check-status',
  templateUrl: './check-status.component.html',
  styleUrls: ['./check-status.component.css']
})
export class CheckStatusComponent {
  userId = '';
  cId = '';
  message = '';
  commonList: any = [];

  constructor(private statusService: CheckStatusService, private router: Router) {}

  onSubmit() {
    var self = this;
    self.message = '';
    self.commonList = [];

    self.statusService.getLoginByUserId(self.userId).subscribe({
      next: function (loginResponse: any) {
        var status = loginResponse.status;

        self.statusService.getComplaintByCId(self.cId).subscribe({
          next: function (cidResponse: any) {
            if (cidResponse.status === status) {
              self.commonList.push({ c_id: cidResponse.c_id, status: cidResponse.status });
            }

            self.statusService.getComplaintsByStatus(status).subscribe({
              next: function (statusListResponse: any) {
                for (var i = 0; i < statusListResponse.length; i++) {
                  var item = statusListResponse[i];
                  if (item.c_id !== self.cId) {
                    self.commonList.push({ c_id: item.c_id, status: item.status });
                  }
                }

                if (self.commonList.length > 0) {
                  self.statusService.setCommonList(self.commonList);
                  self.router.navigate(['/gms/check-status-result']);
                } else {
                 self.router.navigate(['/gms/complaint-registration']);
                }
              },
              error: function () {
                self.message = 'Error fetching complaint list.';
                
              }
            });

          },
          error: function () {
            self.message = 'Error fetching complaint by C_ID.';
          }
        });

      },
      error: function () {
        self.message = 'Invalid User ID or unable to retrieve login data.';
      }
    });
  }
}