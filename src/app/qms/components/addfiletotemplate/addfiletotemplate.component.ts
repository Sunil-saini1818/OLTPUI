// import { Component, OnInit } from '@angular/core';
// import { QmsService, QmsRecord } from '../../services/qms.service';
// import { FormBuilder, FormGroup, Validators } from '@angular/forms';

// @Component({
//   selector: 'app-addfiletotemplate',
//   templateUrl: './addfiletotemplate.component.html',
//   styleUrls: ['./addfiletotemplate.component.css']
// })
// export class AddfiletotemplateComponent implements OnInit {

//   displayedColumns: string[] = ['authorId', 'reviewerId', 'approverId', 'fileHeader'];

//   collegeId: string = '';          // New: input for collegeId
//   selectedTemplateId: string = '';
//   selectedTab = 0;

//   templates: string[] = [];
//   filesInTemplate: QmsRecord[] = [];

//   users = [
//     { id: 'user1', name: 'User One' },
//     { id: 'user2', name: 'User Two' },
//     { id: 'user3', name: 'User Three' }
//   ];

//   msg: string = '';
//   addFileForm: FormGroup;

//   constructor(
//     private qmsService: QmsService,
//     private fb: FormBuilder
//   ) {
//     this.addFileForm = this.fb.group({
//       authorId: ['', Validators.required],
//       reviewerId: ['', Validators.required],
//       approverId: ['', Validators.required],
//       fileHeader: ['', Validators.required]
//     });
//   }

//   ngOnInit(): void {
//     // No initial loading — wait for collegeId input
//   }

//   loadTemplates(): void {
//     if (!this.collegeId) {
//       this.msg = 'Please enter a College ID.';
//       this.templates = [];
//       this.filesInTemplate = [];
//       return;
//     }
//     this.msg = '';
//     this.qmsService.getTemplates(this.collegeId).subscribe({
//       next: (data: string[]) => {
//         this.templates = data;
//         if (this.templates.length > 0) {
//           this.selectedTemplateId = this.templates[0];
//           this.loadFilesForTemplate();
//         } else {
//           this.filesInTemplate = [];
//           this.msg = 'No templates found for this College ID.';
//         }
//       },
//       error: err => {
//         console.error('Error loading templates:', err);
//         this.msg = 'Failed to load templates.';
//       }
//     });
//   }

//   loadFilesForTemplate(): void {
//     if (!this.selectedTemplateId) {
//       this.filesInTemplate = [];
//       return;
//     }
//     this.qmsService.getFiles(this.selectedTemplateId).subscribe({
//       next: (data: QmsRecord[]) => {
//         this.filesInTemplate = data;
//       },
//       error: err => {
//         console.error('Error loading files:', err);
//         this.msg = 'Failed to load files.';
//       }
//     });
//   }

//   onTemplateChange(): void {
//     this.loadFilesForTemplate();
//   }

//   addFile(): void {
//     if (this.addFileForm.invalid) {
//       this.msg = 'Please fill all fields correctly.';
//       return;
//     }
//     const newFile: QmsRecord = this.addFileForm.value;
//     newFile.templateName = this.selectedTemplateId;
//     newFile.collegeId = { collegeId: this.collegeId };  // set collegeId in the new file

//     this.qmsService.createFiles([newFile]).subscribe({
//       next: () => {
//         this.msg = 'File added successfully.';
//         this.addFileForm.reset();
//         this.selectedTab = 0;
//         this.loadFilesForTemplate();
//       },
//       error: err => {
//         console.error('Error adding file:', err);
//         this.msg = 'Error adding file.';
//       }
//     });
//   }

//   getUserName(userId: string): string {
//     const user = this.users.find(u => u.id === userId);
//     return user ? user.name : userId;
//   }
// }


import { Component, OnInit } from '@angular/core';
import { QmsService1, QmsRecord } from '../../services/qms.service1';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-addfiletotemplate',
  templateUrl: './addfiletotemplate.component.html',
  styleUrls: ['./addfiletotemplate.component.css']
})
export class AddfiletotemplateComponent implements OnInit {

  displayedColumns: string[] = ['authorId', 'riviewerId', 'approverId', 'fileHeader'];

  collegeId: string = '';
  selectedTemplateId: string = '';
  selectedTab = 0;

  templates: string[] = [];
  filesInTemplate: QmsRecord[] = [];

  msg: string = '';

  addFileForm: FormGroup;

  constructor(
    private qmsService: QmsService1,
    private fb: FormBuilder
  ) {
    this.addFileForm = this.fb.group({
      authorId: ['', Validators.required],
      riviewerId: ['', Validators.required],
      approverId: ['', Validators.required],
      fileHeader: ['', Validators.required],
      sentToRiviewDate: ['', Validators.required],
      lastDateToRiview: ['', Validators.required],
      countNoOfRiview: [0, Validators.required],
      countNoOfApproves: [0, Validators.required],
      approvedOn: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    // no auto load
  }

  loadTemplates(): void {
    if (!this.collegeId) {
      this.msg = 'Please enter a College ID.';
      this.templates = [];
      this.filesInTemplate = [];
      return;
    }
    this.msg = '';
    this.qmsService.getTemplates(this.collegeId).subscribe({
      next: (data: string[]) => {
        this.templates = data;
        if (this.templates.length > 0) {
          this.selectedTemplateId = this.templates[0];
          this.loadFilesForTemplate();
        } else {
          this.filesInTemplate = [];
          this.msg = 'No templates found for this College ID.';
        }
      },
      error: err => {
        console.error('Error loading templates:', err);
        this.msg = 'Failed to load templates.';
      }
    });
  }

  loadFilesForTemplate(): void {
    if (!this.selectedTemplateId) {
      this.filesInTemplate = [];
      return;
    }
    this.qmsService.getFiles(this.selectedTemplateId).subscribe({
      next: (data: QmsRecord[]) => {
        this.filesInTemplate = data;
      },
      error: err => {
        console.error('Error loading files:', err);
        this.msg = 'Failed to load files.';
      }
    });
  }

  onTemplateChange(): void {
    this.loadFilesForTemplate();
  }

  addFile(): void {
    if (this.addFileForm.invalid) {
      this.msg = 'Please fill all fields correctly.';
      return;
    }

    const formVal = this.addFileForm.value;

    // Convert dates to ISO string format (yyyy-MM-ddTHH:mm:ss)
    const newFile: QmsRecord = {
      authorId: formVal.authorId,
      riviewerId: formVal.riviewerId,
      approverId: formVal.approverId,
      fileHeader: formVal.fileHeader,
      sentToRiviewDate: new Date(formVal.sentToRiviewDate).toISOString(),
      lastDateToRiview: new Date(formVal.lastDateToRiview).toISOString(),
      countNoOfRiview: +formVal.countNoOfRiview,
      countNoOfApproves: +formVal.countNoOfApproves,
      approvedOn: new Date(formVal.approvedOn).toISOString(),
      templateName: this.selectedTemplateId,
      collegeId: { collegeId: this.collegeId }
    };

    this.qmsService.createFiles([newFile]).subscribe({
      next: () => {
        this.msg = 'File added successfully.';
        this.addFileForm.reset();
        this.selectedTab = 0;
        this.loadFilesForTemplate();
      },
      error: err => {
        console.error('Error adding file:', err);
        this.msg = 'Error adding file.';
      }
    });
  }
}
