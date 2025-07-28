import { Component, OnInit } from '@angular/core';
import { AcceptService, SurveyQuesBank, SurveyResult, TakeSurvey } from '../../services/accept.service';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';


@Component({
  selector: 'app-accept-survey',
  templateUrl: './accept-survey.component.html',
  styleUrls: ['./accept-survey.component.css']
})
export class AcceptSurveyComponent  implements OnInit {

//    surveyQuestions: SurveyQuesBank[] = [];
//   surveyForm!: FormGroup;
//   loading = false;
//   error = '';
//   successMessage = '';

//   userId = 'user123'; // or get from session/auth
//   paperId = 1;

//   constructor(private surveyService: AcceptService, private fb: FormBuilder) { }

//   ngOnInit() {
//     this.loadSurveyQuestions(this.paperId);
//   }

//   loadSurveyQuestions(paperId: number) {
//     this.loading = true;
//     this.surveyService.getSurveyPaper(paperId).subscribe({
//       next: questions => {
//         this.surveyQuestions = questions;
//         this.buildForm(questions);
//         this.loading = false;
//       },
//       error: err => {
//         this.error = 'Failed to load survey questions.';
//         this.loading = false;
//       }
//     });
//   }

//   buildForm(questions: SurveyQuesBank[]) {
//     // Create FormArray of FormControls for each question answer, required validator applied
//     this.surveyForm = this.fb.group({
//       answers: this.fb.array(questions.map(() => this.fb.control('', Validators.required)))
//     });
//   }

//   get answers() {
//     return this.surveyForm.get('answers') as FormArray;
//   }

//   onSubmit() {
//       if (this.surveyForm.invalid) {
//     this.error = 'Please answer all questions';
//     return;
//   }
//   const id = uuidv4();


//   this.error = '';
//   this.loading = true;

//   // Gather answers array from form
//   const answers = this.answers.value;  // This is an array of strings

//   const result: SurveyResult = {
//     resultid: 133,  // let backend assign
//     loginid: this.userId,
//     paperid: this.paperId,
//     answer_sheet_set: JSON.stringify(answers),  // send answers serialized as string
//     // add other fields if required
//   };

//   this.surveyService.createResult(result).subscribe({
//     next: res => {
//       this.successMessage = 'Survey submitted successfully!';
//       this.loading = false;
//     },
//     error: err => {
//       this.error = 'Error submitting survey.';
//       this.loading = false;
//     }
//   });
// }

  // surveyForm!: FormGroup;
  // surveyQuestions: SurveyQuesBank[] = [];
  // loading = false;
  // error = '';
  // successMessage = '';

  // showStartScreen = true; // 👈 initially true
  // userId = 'user123';     // from session or auth ideally
  // paperId = 1;

  // constructor(private fb: FormBuilder, private surveyService: AcceptService) {}

  // ngOnInit() {}

  // onAcceptAndStart() {
  //   this.loading = true;
  //   this.surveyService.getResultByLoginAndPaper(this.userId, this.paperId).subscribe({
  //     next: (res) => {
  //       if (res.length > 0) {
  //         const existingAnswers = JSON.parse(res[0].answer_sheet_set || '[]');
  //         this.surveyService.getSurveyPaper(this.paperId).subscribe(questions => {
  //           if (existingAnswers.length === questions.length) {
  //             this.error = 'You have already submitted the survey.';
  //             this.loading = false;
  //           } else {
  //             this.loadSurveyQuestions(questions);
  //           }
  //         });
  //       } else {
  //         this.surveyService.getSurveyPaper(this.paperId).subscribe(questions => {
  //           this.loadSurveyQuestions(questions);
  //         });
  //       }
  //     },
  //     error: () => {
  //       this.error = 'Error loading survey.';
  //       this.loading = false;
  //     }
  //   });
  // }

  // loadSurveyQuestions(questions: SurveyQuesBank[]) {
  //   this.surveyQuestions = questions;
  //   this.surveyForm = this.fb.group({
  //     answers: this.fb.array(questions.map(() => this.fb.control('', Validators.required)))
  //   });
  //   this.showStartScreen = false; // 👈 hide start message, show form
  //   this.loading = false;
  // }

  // get answers() {
  //   return this.surveyForm.get('answers') as FormArray;
  // }

  // onSubmit() {
  //   if (this.surveyForm.invalid) {
  //     this.error = 'Please answer all questions';
  //     return;
  //   }

  //   this.loading = true;

  //   const result: SurveyResult = {
  //     resultid: 0, // backend should assign or update
  //     loginid: this.userId,
  //     paperid: this.paperId,
  //     answer_sheet_set: JSON.stringify(this.answers.value)
  //   };

  //   this.surveyService.createResult(result).subscribe({
  //     next: () => {
  //       this.successMessage = 'Survey submitted successfully!';
  //       this.loading = false;
  //     },
  //     error: () => {
  //       this.error = 'Error submitting survey.';
  //       this.loading = false;
  //     }
  //   });
  // }

  //  surveyForm!: FormGroup;
  // surveyQuestions: SurveyQuesBank[] = [];
  // loading = false;
  // error = '';
  // successMessage = '';

  // showStartScreen = true;

  // // These will be dynamically loaded
  // surveyPapers: TakeSurvey[] = [];
  // users: string[] = [];  // mock user ids or fetch from backend

  // selectedUserId = '';
  // selectedPaperId: number | null = null;

  // constructor(private fb: FormBuilder, private surveyService: AcceptService) {}

  // ngOnInit() {
  //   this.loadSurveyPapers();
  //   this.loadUsers();
  // }

  // loadSurveyPapers() {
  //   this.loading = true;
  //   // Assuming your backend has an API returning all TakeSurvey
  //   this.surveyService.getTakeSurveys().subscribe({
  //     next: (papers) => {
  //       this.surveyPapers = papers;
  //       this.loading = false;
  //     },
  //     error: () => {
  //       this.error = 'Failed to load surveys';
  //       this.loading = false;
  //     }
  //   });
  // }

  // loadUsers() {
  //   // You can fetch from backend; here just mock some users
  //   this.users = ['user123', 'user456', 'user789'];
  // }

  // onAcceptAndStart() {
  //   if (!this.selectedUserId || !this.selectedPaperId) {
  //     this.error = 'Please select User and Survey Paper';
  //     return;
  //   }
  //   this.error = '';
  //   this.loading = true;
  //   this.surveyService.getResultByLoginAndPaper(this.selectedUserId, this.selectedPaperId).subscribe({
  //     next: (res) => {
  //       if (res.length > 0) {
  //         const existingAnswers = JSON.parse(res[0].answer_sheet_set || '[]');
  //         this.surveyService.getSurveyPaper(this.selectedPaperId!).subscribe(questions => {
  //           if (existingAnswers.length === questions.length) {
  //             this.error = 'You have already submitted the survey.';
  //             this.loading = false;
  //           } else {
  //             this.loadSurveyQuestions(questions);
  //           }
  //         });
  //       } else {
  //         this.surveyService.getSurveyPaper(this.selectedPaperId!).subscribe(questions => {
  //           this.loadSurveyQuestions(questions);
  //         });
  //       }
  //     },
  //     error: () => {
  //       this.error = 'Error loading survey.';
  //       this.loading = false;
  //     }
  //   });
  // }

  // loadSurveyQuestions(questions: SurveyQuesBank[]) {
  //   this.surveyQuestions = questions;
  //   this.surveyForm = this.fb.group({
  //     answers: this.fb.array(questions.map(() => this.fb.control('', Validators.required)))
  //   });
  //   this.showStartScreen = false;
  //   this.loading = false;
  // }

  // get answers() {
  //   return this.surveyForm.get('answers') as FormArray;
  // }

  // onSubmit() {
  //   if (this.surveyForm.invalid) {
  //     this.error = 'Please answer all questions';
  //     return;
  //   }

  //   this.loading = true;
  //   const result: SurveyResult = {
  //     resultid: 0,
  //     loginid: this.selectedUserId,
  //     paperid: this.selectedPaperId!,
  //     answer_sheet_set: JSON.stringify(this.answers.value)
  //   };

  //   this.surveyService.createResult(result).subscribe({
  //     next: () => {
  //       this.successMessage = 'Survey submitted successfully!';
  //       this.loading = false;
  //     },
  //     error: () => {
  //       this.error = 'Error submitting survey.';
  //       this.loading = false;
  //     }
  //   });
  // }

  resultid: number = 0;
   loginId: string = '';
  surveyPapers: TakeSurvey[] = [];
  selectedPaperId!: number;

  surveyForm!: FormGroup;
  surveyQuestions: SurveyQuesBank[] = [];

  loading = false;
  error = '';
  successMessage = '';
  showStartScreen = true;
  showQuestions: boolean = true;  // add this line
  showAnswers: boolean = true;    // add this line


  constructor(private surveyService: AcceptService, private fb: FormBuilder) { }

  ngOnInit() {
    this.loadSurveyPapers();
  }

  loadSurveyPapers() {
    this.surveyService.getTakeSurveys().subscribe({
      next: (data) => this.surveyPapers = data,
      error: () => this.error = 'Failed to load survey papers'
    });
  }

  onAcceptAndStart() {
    this.error = '';
    if (!this.loginId || !this.selectedPaperId) {
      this.error = 'Please enter your Login ID and select a Survey Paper';
      return;
    }

    this.loading = true;

    this.surveyService.getResultByLoginAndPaper(this.loginId, this.selectedPaperId).subscribe({
      next: (res) => {
        if (res.length > 0) {
          const existingAnswers = JSON.parse(res[0].answer_sheet_set || '[]');
          this.surveyService.getSurveyPaper(this.selectedPaperId).subscribe({
            next: question => {
              if (existingAnswers.length === question.length) {
                this.error = 'You have already submitted this survey.';
                this.loading = false;
              } else {
                this.loadSurveyQuestions(question);
              }
            },
            error: () => {
              this.error = 'Failed to load survey questions';
              this.loading = false;
            }
          });
        } else {
          this.surveyService.getSurveyPaper(this.selectedPaperId).subscribe({
            next: question => this.loadSurveyQuestions(question),
            error: () => {
              this.error = 'Failed to load survey questions';
              this.loading = false;
            }
          });
        }
      },
      error: () => {
        this.error = 'Error checking previous survey submissions';
        this.loading = false;
      }
    });
  }

  // loadSurveyQuestions(questions: SurveyQuesBank[]) {
  //   this.surveyQuestions = questions;
  //   this.surveyForm = this.fb.group({
  //     answers: this.fb.array(questions.map(() => this.fb.control('', Validators.required)))
  //   });
  //   this.showStartScreen = false;
  //   this.loading = false;
  // }
loadSurveyQuestions(question: SurveyQuesBank[]) {
  this.surveyQuestions = question;
  this.surveyForm = this.fb.group({
    answers: this.fb.array(question.map(() => this.fb.control('', Validators.required)))
  });
   this.showQuestions = true;
  this.showAnswers = true;

  this.showStartScreen = false;
  this.loading = false;
}
  get answers() {
    return this.surveyForm.get('answers') as FormArray;
  }

 onSubmit() {
  if (this.surveyForm.invalid) {
    this.error = 'Please answer all questions';
    return;
  }

  this.loading = true;
  this.error = '';
  this.successMessage = '';

  // Build result object conditionally
  const result: Partial<SurveyResult> = {
    resultid : this.resultid,
    loginid: this.loginId,
    paperid: this.selectedPaperId,
    answer_sheet_set: JSON.stringify(this.answers.value)
  };

  // Agar resultId valid aur > 0 ho tabhi add karo
  // if (this.resultId && this.resultId > 0) {
  //   result.resultId = this.resultId;
  // }
  // Agar resultId nahi diya toh ye field backend me nahi jayega, aur backend apna ID assign karega

  this.surveyService.createResult(result as SurveyResult).subscribe({
    next: () => {
      this.successMessage = 'Survey submitted successfully!';
      this.loading = false;
    },
    // error: (err) => {
    //   this.loading = false;
    //   if (err?.error && typeof err.error === 'string' && err.error.includes('SQLCODE=-803')) {
    //     this.error = 'Result ID already exists. Please enter a unique Result ID.';
    //     this.resultId = 0;  // Clear input
    //   } else {
    //     this.error = 'Error submitting survey.';
    //   }
    // }
  });
}
}


