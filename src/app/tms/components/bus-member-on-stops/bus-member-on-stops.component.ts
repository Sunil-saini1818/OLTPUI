import { Component, OnInit } from '@angular/core';
import { TmsService } from '../../services/tms.service'; // Adjust path
import { AuthService } from 'src/app/homeServices/auth/auth.service'; // Adjust path
import { ActivatedRoute, Router } from '@angular/router';
import { UserSession } from 'src/app/homeInterfaces/userSession'; // Adjust path

interface Student {
  regNo: number;
  firstName: string;
  lastName: string;
  // Include other fields if needed for future use
}

interface Employee {
  empId: string;
  firstName: string;
  lastName: string;
  // Include other fields if needed
}

interface BusMemberData {
  student: Student[];
  employee: Employee[];
  stops: string[];
}

@Component({
  selector: 'app-bus-member-on-stops',
  templateUrl: './bus-member-on-stops.component.html',
  styleUrls: ['./bus-member-on-stops.component.css']
})
export class BusMemberOnStopsComponent implements OnInit {
  busMemberData: BusMemberData | null = null;
  selectedStop: string | null = null;
  errorMessage: string | null = null;
  loading: boolean = true;
  session: UserSession | null = null;

  // Pagination for students
  studentPage: number = 1;
  studentPageSize: number = 10;
  studentTotalItems: number = 0;

  // Pagination for employees
  employeePage: number = 1;
  employeePageSize: number = 10;
  employeeTotalItems: number = 0;

  // Expose Math for template
  Math = Math;

  constructor(
    private tmsService: TmsService,
    private authService: AuthService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.session = this.authService.getUserSession();
    this.route.queryParams.subscribe(params => {
      const routeId = params['routeId'];
      console.log('Received routeId:', routeId);
      if (routeId) {
        if (!this.session?.cuid?.collegeId) {
          this.errorMessage = 'No college ID available in session.';
          this.loading = false;
          return;
        }
        this.loadStops(routeId, String(this.session.cuid.collegeId));
      } else {
        this.errorMessage = 'No route ID provided.';
        this.loading = false;
      }
    });
  }

  loadStops(routeId: string, collegeId: string) {
    this.loading = true;
    this.tmsService.getStopList(routeId, collegeId).subscribe(
      (stops: string[]) => {
        console.log('Fetched stops:', stops);
        this.busMemberData = { student: [], employee: [], stops };
        this.selectedStop = stops && stops.length > 0 ? stops[0] : null;
        if (this.selectedStop) {
          this.loadMembers(routeId, collegeId, this.selectedStop);
        } else {
          this.studentTotalItems = 0;
          this.employeeTotalItems = 0;
          this.errorMessage = stops.length === 0 ? 'No stops found for this route.' : null;
          this.loading = false;
        }
      },
      error => {
        console.error('Error fetching stops:', error);
        this.errorMessage = 'Failed to load stops. Please try again later.';
        this.loading = false;
      }
    );
  }

  onStopChange() {
    if (this.selectedStop && this.busMemberData) {
      const routeId = this.route.snapshot.queryParams['routeId'];
      const collegeId = this.session?.cuid?.collegeId;
      if (routeId && collegeId) {
        this.loadMembers(routeId, String(collegeId), this.selectedStop);
      }
    }
  }

  loadMembers(routeId: string, collegeId: string, stop: string) {
    this.loading = true;
    this.tmsService.getStFtStop(routeId, collegeId, stop).subscribe(
      (data: { student: Student[]; employee: Employee[] }) => {
        console.log('Fetched members for stop:', data);
        this.busMemberData = {
          student: data.student,
          employee: data.employee,
          stops: this.busMemberData?.stops || []
        };
        this.studentTotalItems = data.student ? data.student.length : 0;
        this.employeeTotalItems = data.employee ? data.employee.length : 0;
        this.studentPage = 1;
        this.employeePage = 1;
        this.errorMessage = null;
        this.loading = false;
      },
      error => {
        console.error('Error fetching members:', error);
        this.errorMessage = 'Failed to load members for the selected stop.';
        this.loading = false;
      }
    );
  }

  // Pagination for students
  get paginatedStudents(): Student[] {
    if (!this.busMemberData?.student) return [];
    const start = (this.studentPage - 1) * this.studentPageSize;
    return this.busMemberData.student.slice(start, start + this.studentPageSize);
  }

  onStudentPageChange(page: number) {
    this.studentPage = page;
  }

  // Pagination for employees
  get paginatedEmployees(): Employee[] {
    if (!this.busMemberData?.employee) return [];
    const start = (this.employeePage - 1) * this.employeePageSize;
    return this.busMemberData.employee.slice(start, start + this.employeePageSize);
  }

  onFacultyPageChange(page: number) {
    this.employeePage = page;
  }

  gotoOtherInquiry() {
    this.router.navigate(['homeMainConsole/tms/tms-detail']);
  }

  gotoHomePage() {
    this.router.navigate(['/']);
  }
}