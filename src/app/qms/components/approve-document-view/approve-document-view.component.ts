import { Component, OnInit } from '@angular/core';
import { QmsService } from '../../services/qms.service';  // Import QmsService

@Component({
  selector: 'app-approve-document-view',
  templateUrl: './approve-document-view.component.html',
  styleUrls: ['./approve-document-view.component.css']
})
export class ApproveDocumentViewComponent implements OnInit {
  qmsList: any[] = [];  // List to hold the fetched QMS records
  message: string = '';  // Message to show on actions
  templateName: string = '';  // Input for template name

  constructor(private qmsService: QmsService) {}

  ngOnInit(): void {
    // Initial fetch of data can be done here if needed, but now we wait for user input
  }

  // Fetch QMS data from the backend using the template name
  fetchQmsData(): void {
    if (this.templateName.trim() === '') {
      this.message = 'Please enter a template name.';
      return;
    }

    this.qmsService.getFiles(this.templateName)  // Pass template name to service
      .subscribe(
        (data) => {
          this.qmsList = data;  // Update qmsList with the fetched data
          if (data.length === 0) {
            this.message = 'No records found for the specified template.';
          } else {
            this.message = '';
          }
        },
        (error) => {
          console.error('Error fetching data:', error);
          this.message = 'Error fetching data';
        }
      );
  }

  // Handle the document approval action
  approveDocument(qms: any): void {
    this.qmsService.sendToApprover(qms)  // Call service to send to approver
      .subscribe(
        (response) => {
          this.message = `Document "${qms.fileHeader}" approved successfully!`;
        },
        (error) => {
          this.message = 'Error approving document';
          console.error('Error:', error);
        }
      );
  }
}
