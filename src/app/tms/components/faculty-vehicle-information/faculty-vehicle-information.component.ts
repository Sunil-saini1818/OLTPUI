import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TmsService } from '../../services/tms.service'; // Adjust path
import { AuthService } from 'src/app/homeServices/auth/auth.service'; // Adjust path
import { UserSession } from 'src/app/homeInterfaces/userSession'; // Adjust path

interface FacultyVehicleInfo {
  facultyId: string;
  facultyName: string;
  phoneNo: number;
  routeId: string;
  stopCode: string;
  stopName: string;
  arrivalTime: string;
  departureTime: string;
}

@Component({
  selector: 'app-faculty-vehicle-information',
  templateUrl: './faculty-vehicle-information.component.html',
  styleUrls: ['./faculty-vehicle-information.component.css']
})
export class FacultyVehicleInformationComponent implements OnInit {
  facultyInfo: FacultyVehicleInfo | null = null;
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
      const empId = params['empId'];
      console.log('Received empId:', empId);
      if (empId) {
        this.loadFacultyInfo(empId);
      } else {
        this.errorMessage = 'No faculty ID provided.';
        this.loading = false;
      }
    });
  }

  loadFacultyInfo(empId: string) {
    this.loading = true;
    this.tmsService.getFacultyVehicleVerification(empId).subscribe(
      (data: any) => {
        console.log('Fetched faculty vehicle info:', data);
        this.facultyInfo = {
          facultyId: data.employee.empId,
          facultyName: `${data.employee.firstName} ${data.employee.lastName}`.trim(),
          phoneNo: data.employee.pNo,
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
        console.error('Error fetching faculty vehicle info:', error);
        this.errorMessage = 'Failed to load faculty vehicle information.';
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