// import { Component } from '@angular/core';
// import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { FileupdateService,SurveyQuesdetail} from '../../services/fileupdate.service';
// import { HttpEvent, HttpEventType, HttpResponse } from '@angular/common/http';

// @Component({
//   selector: 'app-file-updation',
//   templateUrl: './file-updation.component.html',
//   styleUrls: ['./file-updation.component.css']
// })
// export class FileUpdationComponent {
//       surveys: SurveyQuesdetail[] = [];
//   selectedFile?: File;
//   form: FormGroup;

//   constructor(private surveyService: FileupdateService, private fb: FormBuilder) {
//     this.form = this.fb.group({
//       survey: [null, Validators.required],  // Will hold SurveyQuesdetail object
//       file: [null, Validators.required]
//     });
//   }

 
//   ngOnInit(): void {
//   this.surveyService.getSurveys().subscribe(
//     (data) => {
//       console.log('Surveys from backend:', data);  // Add this line
//       this.surveys = data;
//     },
//     (error) => console.error('Error fetching surveys', error)
//   );
// }

//   onFileSelected(event: any) {
//     if (event.target.files.length > 0) {
//       this.selectedFile = event.target.files[0];
//       this.form.patchValue({ file: this.selectedFile });
//     }
//   }

//   onSubmit() {
//     if (this.form.invalid || !this.selectedFile) {
//       return;
//     }

//     const selectedSurvey: SurveyQuesdetail = this.form.value.survey;

//     // Construct the surveyQuesdetail object to send
//     // const surveyQuesdetailToSend: SurveyQuesdetail = {
//     //   surveyId: selectedSurvey.surveyId,
//     //   surveyName: selectedSurvey.surveyName,
//     //   fileName: '',                // You can fill this if needed
//     //   dateOfCreation: new Date(), // Or keep as it is, or take from selectedSurvey if available
//     //   componentId: selectedSurvey.component?.componentId || '1',
//     //   componentName: selectedSurvey.component?.componentName || '1', // fallback to 1 if missing
//     //   assignid: selectedSurvey.assignid || 1        // fallback to 1 if missing
//     // };

//       const surveyQuesdetailToSend: SurveyQuesdetail = {
//       surveyId: selectedSurvey.surveyId,
//       surveyName: selectedSurvey.surveyName,
//       fileName: this.form.value.fileName, // manually entered filename
//       dateOfCreation: new Date(),
//       assignid: selectedSurvey.assignid ?? 1,
//       component: selectedSurvey.component // full component object
//     };

//     this.surveyService.updateFile(surveyQuesdetailToSend, this.selectedFile).subscribe(
//       (res) => alert('File updated successfully!'),
//       (err) => alert('Error updating file: ' + err.message)
//     );
//   }}



import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FileupdateService, SurveyQuesdetail } from '../../services/fileupdate.service';

@Component({
  selector: 'app-file-updation',
  templateUrl: './file-updation.component.html',
  styleUrls: ['./file-updation.component.css']
})
export class FileUpdationComponent implements OnInit {
  form: FormGroup;
  surveys: SurveyQuesdetail[] = [];
  selectedFile?: File;

  constructor(private fb: FormBuilder, private surveyService: FileupdateService) {
    this.form = this.fb.group({
      survey: [null, Validators.required],
      file: [null, Validators.required]
    });
  }

  ngOnInit(): void {
    this.surveyService.getSurveys().subscribe(
      data => this.surveys = data,
      err => console.error('Failed to load surveys', err)
    );
  }

  onFileSelected(event: any): void {
    if (event.target.files.length > 0) {
      this.selectedFile = event.target.files[0];
      this.form.patchValue({ file: this.selectedFile });
    }
  }

  onSubmit(): void {
    if (this.form.invalid || !this.selectedFile) return;

    const selectedSurvey = this.form.value.survey;

    const payload: SurveyQuesdetail = {
      surveyId: selectedSurvey.surveyId,
      assignid: selectedSurvey.assignid,
      conductorId: selectedSurvey.conductorId,
      dateOfCreation: new Date(),
      componentId: {
        componentId: "1"
      },
      status: selectedSurvey.status || 'ACTIVE',
      comment: selectedSurvey.comment || '',
      fileName: this.selectedFile.name,
      surveyName: selectedSurvey.surveyName,
      startDate: selectedSurvey.startDate,
      endDate: selectedSurvey.endDate
    };

    this.surveyService.updateFile(payload, this.selectedFile).subscribe(
      () => alert('File updated successfully'),
      (err) => alert('Error updating file: ' + err.message)
    );
  }
}
