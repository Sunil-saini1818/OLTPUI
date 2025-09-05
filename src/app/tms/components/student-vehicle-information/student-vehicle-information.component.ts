import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TmsService } from '../../services/tms.service'; // Adjust path
import { AuthService } from 'src/app/homeServices/auth/auth.service'; // Adjust path
import { UserSession } from 'src/app/homeInterfaces/userSession'; // Adjust path

interface StudentVehicleInfo {
  studentId: string;
  studentName: string;
  routeId: string;
  stopCode: string;
  stopName: string;
  arrivalTime: string;
  departureTime: string;
}

@Component({
  selector: 'app-student-vehicle-information',
  templateUrl: './student-vehicle-information.component.html',
  styleUrls: ['./student-vehicle-information.component.css']
})
export class StudentVehicleInformationComponent implements OnInit {
  studentInfo: StudentVehicleInfo | null = null;
  errorMessage: string | null = null;
  loading: boolean = true;
  session: UserSession | null = null;

  constructor(
    private tmsService: TmsService,
    private authService: AuthService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.session = this.authService.getUserSession();
    this.route.queryParams.subscribe(params => {
      const studentId = params['studentId'];
      console.log('Received studentId:', studentId);
      if (studentId) {
        this.loadStudentInfo(studentId);
      } else {
        this.errorMessage = 'No student ID provided.';
        this.loading = false;
      }
    });
  }

  loadStudentInfo(studentId: string) {
    this.loading = true;
    this.tmsService.getStudentVehicleVerification(studentId).subscribe(
      (data: any) => {
        console.log('Fetched student vehicle info:', data);
        this.studentInfo = {
          studentId: data.sb.regNo.toString(),
          studentName: `${data.sb.firstName} ${data.sb.lastName}`.trim(),
          routeId: data.vehicleStudentRegistration.routeId,
          stopCode: data.stopDetail.stopCode,
          stopName: data.stopDetail.stopName,
          arrivalTime: data.stopDetail.stopToCollegeTime,
          departureTime: data.stopDetail.collegeToStopTime
        };
        this.errorMessage = null;
        this.loading = false;
      },
      error => {
        console.error('Error fetching student vehicle info:', error);
        this.errorMessage = 'Failed to load student vehicle information.';
        this.loading = false;
      }
    );
  }

  gotoHomePage() {
    this.router.navigate(['/']);
  }

  gotoOtherInquiry() {
    this.router.navigate(['homeMainConsole/tms/tms-detail']);
  }
}