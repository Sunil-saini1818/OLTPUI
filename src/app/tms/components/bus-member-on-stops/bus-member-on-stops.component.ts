import { Component, OnInit } from '@angular/core';
import { TmsService } from '../../services/tms.service'; // Adjust path
import { AuthService } from 'src/app/homeServices/auth/auth.service'; // Adjust path
import { ActivatedRoute, Router } from '@angular/router';
import { UserSession } from 'src/app/homeInterfaces/userSession'; // Adjust path

interface Student {
  regNo: string;
  firstName: string;
  lastName: string;
}

interface Faculty {
  empId: string;
  firstName: string;
  lastName: string;
}

interface BusMemberData {
  students: Student[];
  faculty: Faculty[];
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

  // Pagination for faculty
  facultyPage: number = 1;
  facultyPageSize: number = 10;
  facultyTotalItems: number = 0;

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
    this.tmsService.getBusMemberOnStops(routeId, collegeId, null).subscribe(
      (data: BusMemberData) => {
        console.log('Fetched stops:', data);
        this.busMemberData = data;
        this.selectedStop = data.stops && data.stops.length > 0 ? data.stops[0] : null;
        this.studentTotalItems = data.students ? data.students.length : 0;
        this.facultyTotalItems = data.faculty ? data.faculty.length : 0;
        this.errorMessage = null;
        this.loading = false;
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
    this.tmsService.getBusMemberOnStops(routeId, collegeId, stop).subscribe(
      (data: BusMemberData) => {
        console.log('Fetched members for stop:', data);
        this.busMemberData = {
          students: data.students,
          faculty: data.faculty,
          stops: this.busMemberData?.stops || [] // Preserve existing stops
        };
        this.studentTotalItems = data.students ? data.students.length : 0;
        this.facultyTotalItems = data.faculty ? data.faculty.length : 0;
        this.studentPage = 1;
        this.facultyPage = 1;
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
    if (!this.busMemberData?.students) return [];
    const start = (this.studentPage - 1) * this.studentPageSize;
    return this.busMemberData.students.slice(start, start + this.studentPageSize);
  }

  onStudentPageChange(page: number) {
    this.studentPage = page;
  }

  // Pagination for faculty
  get paginatedFaculty(): Faculty[] {
    if (!this.busMemberData?.faculty) return [];
    const start = (this.facultyPage - 1) * this.facultyPageSize;
    return this.busMemberData.faculty.slice(start, start + this.facultyPageSize);
  }

  onFacultyPageChange(page: number) {
    this.facultyPage = page;
  }

  gotoOtherInquiry() {
    this.router.navigate(['/other-inquiry']);
  }

  gotoHomePage() {
    this.router.navigate(['/']);
  }
}