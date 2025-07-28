// import { Component } from '@angular/core';
// import { ApproverConsoleService } from '../../services/approver-console.service';

// @Component({
//   selector: 'app-approver-console',
//   templateUrl: './approver-console.component.html',
//   styleUrls: ['./approver-console.component.css']
// })
// export class ApproverConsoleComponent {
//   records: any[] = [];
//   loading = false;
//   errorMsg = '';

//   constructor(private approverService: ApproverConsoleService) {}

//   loadRecords(templateName: string) {
//     this.loading = true;
//     this.errorMsg = '';
//     this.approverService.getRecords(templateName).subscribe({
//       next: (data: any[]) => {
//         this.records = data;
//         this.loading = false;
//       },
//       error: () => {
//         this.errorMsg = 'Failed to load records from server.';
//         this.loading = false;
//       }
//     });
//   }

//   approve(record: any) {
//     this.approverService.approveRecord(record).subscribe({
//       next: () => {
//         record.status = 'Approved';
//         alert('Record approved successfully.');
//       },
//       error: () => {
//         alert('Error approving record.');
//       }
//     });
//   }

//   reject(record: any) {
//     this.approverService.rejectRecord(record).subscribe({
//       next: () => {
//         record.status = 'Rejected';
//         alert('Record rejected.');
//       },
//       error: () => {
//         alert('Error rejecting record.');
//       }
//     });
//   }

//   download(sno: number) {
//     this.approverService.downloadFile(sno).subscribe({
//       next: (blob) => {
//         const url = window.URL.createObjectURL(blob);
//         const a = document.createElement('a');
//         a.href = url;
//         a.download = `record_${sno}.pdf`;
//         a.click();
//         window.URL.revokeObjectURL(url);
//       },
//       error: () => alert('Download failed.')
//     });
//   }
// }


// import { Component, OnInit } from '@angular/core';
// import { ApproverConsoleService, QmsRecord } from '../../services/approver-console.service';

// @Component({
//   selector: 'app-approver-console',
//   templateUrl: './approver-console.component.html',
//   styleUrls: ['./approver-console.component.css']
// })
// export class ApproverConsoleComponent implements OnInit {

//   records: QmsRecord[] = [];
//   loading = false;
//   errorMsg = '';
//   templateName = 'default'; // or bind this via input/select

//   constructor(private approverConsoleService: ApproverConsoleService) { }

//   ngOnInit(): void {
//     this.loadRecords();
//   }

//   loadRecords(): void {
//     this.loading = true;
//     this.errorMsg = '';
//     this.approverConsoleService.getFiles(this.templateName).subscribe({
//       next: data => {
//         this.records = data;
//         this.loading = false;
//       },
//       error: err => {
//         this.errorMsg = 'Error loading records: ' + (err.message || err.statusText);
//         this.loading = false;
//       }
//     });
//   }

//   approve(record: QmsRecord): void {
//     this.approverConsoleService.approveRecord(record).subscribe({
//       next: () => {
//         record.status = 'Approved';
//         record.approvedCount = (record.approvedCount || 0) + 1;
//         record.approvalTime = new Date().toISOString();
//       },
//       error: err => {
//         alert('Error approving record: ' + (err.message || err.statusText));
//       }
//     });
//   }

//   reject(record: QmsRecord): void {
//     this.approverConsoleService.rejectRecord(record).subscribe({
//       next: () => {
//         record.status = 'Rejected';
//       },
//       error: err => {
//         alert('Error rejecting record: ' + (err.message || err.statusText));
//       }
//     });
//   }

//   download(record: QmsRecord): void {
//     alert('Download not available: No file associated with this record.');
//   }
// }




// import { Component, OnInit } from '@angular/core';
// import { MatSnackBar } from '@angular/material/snack-bar';
// import { ApproverConsoleService, QmsRecord } from '../../services/approver-console.service';

// @Component({
//   selector: 'app-approver-console',
//   templateUrl: './approver-console.component.html',
//   styleUrls: ['./approver-console.component.css']
// })
// export class ApproverConsoleComponent implements OnInit {
//   templateName: string = '';
//   records: QmsRecord[] = [];
//   loading = false;
//   displayedColumns: string[] = ['id', 'title', 'status', 'actions'];

//   constructor(
//     private approverConsoleService: ApproverConsoleService,
//     private snackBar: MatSnackBar
//   ) {}

//   ngOnInit(): void {}

//   fetchRecords(): void {
//     if (!this.templateName.trim()) {
//       this.snackBar.open('Please enter a template name', 'Close', { duration: 3000 });
//       return;
//     }
//     this.loading = true;
//     this.approverConsoleService.getFiles(this.templateName).subscribe({
//       next: (data: QmsRecord[]) => {
//         this.records = data;
//         this.loading = false;
//       },
//       error: (err) => {
//         console.error('Error fetching files:', err);
//         this.snackBar.open('Failed to load records', 'Close', { duration: 3000 });
//         this.records = [];
//         this.loading = false;
//       }
//     });
//   }

//   approveRecord(record: QmsRecord): void {
//     this.loading = true;
//     this.approverConsoleService.approve(record).subscribe({
//       next: () => {
//         this.snackBar.open('Record approved successfully', 'Close', { duration: 3000 });
//         this.fetchRecords(); // refresh list
//       },
//       error: (err) => {
//         this.snackBar.open('Error approving record: ' + err.message, 'Close', { duration: 4000 });
//         this.loading = false;
//       }
//     });
//   }

//   rejectRecord(record: QmsRecord): void {
//     this.loading = true;
//     this.approverConsoleService.reject(record).subscribe({
//       next: () => {
//         this.snackBar.open('Record rejected successfully', 'Close', { duration: 3000 });
//         this.fetchRecords(); // refresh list
//       },
//       error: (err) => {
//         this.snackBar.open('Error rejecting record: ' + err.message, 'Close', { duration: 4000 });
//         this.loading = false;
//       }
//     });
//   }

//   downloadRecord(): void {
//     this.snackBar.open('Download is not available for these records.', 'Close', { duration: 3000 });
//   }
// }


// import { Component, OnInit } from '@angular/core';
// import { ApproverConsoleService, QmsRecord } from '../../services/approver-console.service';

// @Component({
//   selector: 'app-approver-console',
//   templateUrl: './approver-console.component.html',
//   styleUrls: ['./approver-console.component.css']
// })
// export class ApproverConsoleComponent implements OnInit {
//   records: QmsRecord[] = [];
//   displayedColumns = ['sno', 'fileHeader', 'countNoOfApproves', 'status', 'approvedOn', 'actions'];
//   loading = false;
//   templateName = 'Template A';  // example template to load records for

//   constructor(private approverConsoleService: ApproverConsoleService) {}

//   ngOnInit() {
//     this.loadRecords();
//   }

//   loadRecords() {
//     this.loading = true;
//     this.approverConsoleService.getFiles(this.templateName).subscribe({
//       next: data => {
//         this.records = data;
//         this.loading = false;
//       },
//       error: err => {
//         console.error('Error loading records:', err);
//         this.records = [];
//         this.loading = false;
//       }
//     });
//   }

//   approve(record: QmsRecord) {
//     this.approverConsoleService.approve(record).subscribe({
//       next: msg => {
//         console.log('Approved:', msg);
//         record.status = 'Approved';
//         record.countNoOfApproves += 1;
//         record.approvedOn = new Date().toISOString();
//       },
//       error: err => console.error('Approve error:', err)
//     });
//   }

//   reject(record: QmsRecord) {
//     this.approverConsoleService.reject(record).subscribe({
//       next: msg => {
//         console.log('Rejected:', msg);
//         record.status = 'Rejected';
//       },
//       error: err => console.error('Reject error:', err)
//     });
//   }
// }



import { Component, OnInit } from '@angular/core';
import { ApproverConsoleService, QmsRecord } from '../../services/approver-console.service';

@Component({
  selector: 'app-approver-console',
  templateUrl: './approver-console.component.html',
  styleUrls: ['./approver-console.component.css']
})
export class ApproverConsoleComponent implements OnInit {
  templateName: string = '';
  records: QmsRecord[] = [];
  loading: boolean = false;

  displayedColumns: string[] = [
    'sno',
    'fileHeader',
    'countNoOfApproves',
    'status',
    'approvedOn',
    'actions'
  ];

  constructor(private consoleService: ApproverConsoleService) {}

  ngOnInit(): void {}

  loadRecords(): void {
    if (!this.templateName.trim()) {
      alert("Please enter a template name");
      return;
    }

    this.loading = true;
    this.consoleService.getFiles(this.templateName).subscribe({
      next: (data) => {
        this.records = data;
        this.loading = false;
      },
      error: (err) => {
        console.error("Failed to load records", err);
        this.loading = false;
      }
    });
  }

  approve(record: QmsRecord): void {
    this.consoleService.approve(record).subscribe({
      next: (res) => {
        alert(res);
        this.loadRecords(); // Refresh the list
      },
      error: (err) => {
        console.error("Approval failed", err);
        alert("Approval failed");
      }
    });
  }

  reject(record: QmsRecord): void {
    this.consoleService.reject(record).subscribe({
      next: (res) => {
        alert(res);
        this.loadRecords(); // Refresh the list
      },
      error: (err) => {
        console.error("Rejection failed", err);
        alert("Rejection failed");
      }
    });
  }
}
