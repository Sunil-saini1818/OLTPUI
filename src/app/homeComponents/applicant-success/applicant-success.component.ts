import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { VacancyService } from 'src/app/homeServices/vacancy.service';
import * as confetti from 'canvas-confetti';
import { ActivatedRoute, Router } from '@angular/router';
interface Applicant {
  applicationId: string;
  applicantId: string;
  firstName: string;
  middleName: string;
  lastName: string;
  salutation: string;
  dateOfBirth: string;
  emailId: string;
  phoneNo: number;
  tenthMarks: number;
  tenthMaxMarks: number;
  twelthMarks: number;
  twelthMaxMarks: number;
  highestQualification: string;
  descriptionHq: string;
  university: string;
  yearOfPassingHq: number;
  percentageHq: number;
  status: string;
  typeApplicaition: string;
  monthsContract: number;
  typecategory: string;
  totalPhases: number;
  presentPhase: number;
  phaseName: string | null;
  reasonRejection: string | null;
  boardOfTenth: string;
  boardOfTwelth: string;
  boardOfGraduation: string;
  boardOfPg: string | null;
  boardOfDiploma: string | null;
  diplomaMarks: number;
  diplomaMaxMarks: number;
  yearOfPassing10: number;
  yearOfPassing12: number;
  yearOfPassingGraduation: number;
  yearOfPassingPg: number;
  yearOfPassingDiploma: number;
  grauaduationMarks: number;
  grauaduationMaxMarks: number;
  pgMarks: number;
  pgMaxMarks: number;
  experience: string | null;
  document: string | null;
  r1name: string;
  r1mail: string;
  r1contact: number;
  r2name: string;
  r2mail: string;
  r2contact: number;
  r3name: string;
  r3mail: string;
  r3contact: number;
  vacancyId: {
    vacancyId: string;
    post: { postName: string };
    departmentId: { deptName: string };
    finalSalary: number;
    lastDate: string;
  };
}
@Component({
  selector: 'app-applicant-success',
  templateUrl: './applicant-success.component.html',
  styleUrls: ['./applicant-success.component.css']
})
export class ApplicantSuccessComponent implements OnInit {
  applicant: Applicant | null = null;
  errorMessage: string = '';
  loading: boolean = false;
  applicantId: string | null = null;

  constructor(
    private applicantService: VacancyService,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
    private router : Router
  ) {}

ngOnInit(): void {
  const navigation = this.router.getCurrentNavigation();
  let applicantId = navigation?.extras?.state?.['applicantId'];

  if (!applicantId) {
    applicantId = this.route.snapshot.queryParams['applicantId'];
  }

  this.applicantId = applicantId;
  console.log('Applicant ID:', this.applicantId);

  if (this.applicantId) {
    this.fetchApplicantData(this.applicantId);
  } else {
    this.setMockData();
  }
}



fetchApplicantData(applicantId: string): void {
  this.loading = true;
  console.log("Fetching data for applicant ID:", applicantId);
  this.applicantService.getApplicantById(applicantId).subscribe({
    next: (data) => {
      console.log("Fetched data:", data);
      this.applicant = data;
      this.loading = false;
      this.cdr.detectChanges(); // Force change detection
    },
    error: (error) => {
      console.error("Error fetching data:", error);
      this.errorMessage = error.message;
      this.loading = false;
      this.setMockData();
    },
  });
}




  setMockData(): void {
    this.applicant = {
      applicationId: '9',
      applicantId: 'A09',
      firstName: 'charu',
      middleName: '',
      lastName: 'sharma',
      salutation: '--None--',
      dateOfBirth: '1999-06-02',
      emailId: 'm@gmail.com',
      phoneNo: 5163627272,
      tenthMarks: 880.0,
      tenthMaxMarks: 1000.0,
      twelthMarks: 753.0,
      twelthMaxMarks: 1000.0,
      highestQualification: 'btech',
      descriptionHq: '',
      university: 'rtu',
      yearOfPassingHq: 2018,
      percentageHq: 80.0,
      status: 'Accepted',
      typeApplicaition: 'Contractual',
      monthsContract: 12,
      typecategory: 'Direct',
      totalPhases: 0,
      presentPhase: 0,
      phaseName: null,
      reasonRejection: null,
      boardOfTenth: 'icse',
      boardOfTwelth: 'ise',
      boardOfGraduation: 'RTU',
      boardOfPg: null,
      boardOfDiploma: null,
      diplomaMarks: 0.0,
      diplomaMaxMarks: 0.0,
      yearOfPassing10: 2011,
      yearOfPassing12: 2015,
      yearOfPassingGraduation: 2020,
      yearOfPassingPg: 0,
      yearOfPassingDiploma: 0,
      grauaduationMarks: 835.0,
      grauaduationMaxMarks: 1000.0,
      pgMarks: 0.0,
      pgMaxMarks: 0.0,
      experience: null,
      document: null,
      r1name: 'anil',
      r1mail: 'm@gmail.com',
      r1contact: 9876543210,
      r2name: 's',
      r2mail: 'a@skit.ac.in',
      r2contact: 9876543210,
      r3name: 'a',
      r3mail: 'a@skit.ac.in',
      r3contact: 5362823929,
      vacancyId: {
        vacancyId: 'EV010',
        post: { postName: 'Faculty' },
        departmentId: { deptName: 'ECE' },
        finalSalary: 2000,
        lastDate: '2019-06-21',
      },
    };
    this.loading = false;
    this.errorMessage = 'Displaying sample data (no applicant ID provided or backend error).';
    this.cdr.detectChanges(); // Force change detection
  }

  printApplication(): void {
    window.print();
  }

  triggerConfetti(): void {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });
  }
}