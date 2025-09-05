import { Component, OnInit } from '@angular/core';
import { TmsService } from '../../services/tms.service'; // Adjust path
import { AuthService } from 'src/app/homeServices/auth/auth.service'; // Adjust path
import { ActivatedRoute, Router } from '@angular/router';
import { UserSession } from 'src/app/homeInterfaces/userSession'; // Adjust path

interface Student {
  regNo: number;
  firstName: string;
  lastName: string;
  // Include other fields if needed
}

@Component({
  selector: 'app-students-on-route',
  templateUrl: './students-on-route.component.html',
  styleUrls: ['./students-on-route.component.css']
})
export class StudentsOnRouteComponent implements OnInit {
  students: Student[] | null = null;
  errorMessage: string | null = null;
  loading: boolean = true;
  session: UserSession | null = null;

  // Pagination
  page: number = 1;
  pageSize: number = 10;
  totalItems: number = 0;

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
        this.loadStudents(routeId, String(this.session.cuid.collegeId));
      } else {
        this.errorMessage = 'No route ID provided.';
        this.loading = false;
      }
    });
  }

  loadStudents(routeId: string, collegeId: string) {
    this.loading = true;
    this.tmsService.getStudentsOnRoute(routeId, collegeId).subscribe(
      (data: Student[]) => {
        console.log('Fetched students:', data);
        this.students = data;
        this.totalItems = data ? data.length : 0;
        this.errorMessage = null;
        this.loading = false;
      },
      error => {
        console.error('Error fetching students:', error);
        this.errorMessage = 'Failed to load students. Please try again later.';
        this.loading = false;
      }
    );
  }

  // Pagination
  get paginatedStudents(): Student[] {
    if (!this.students) return [];
    const start = (this.page - 1) * this.pageSize;
    return this.students.slice(start, start + this.pageSize);
  }

  onPageChange(page: number) {
    this.page = page;
  }

  gotoOtherInquiry() {
    this.router.navigate(['homeMainConsole/tms/tms-detail']);
  }

  gotoHomePage() {
    this.router.navigate(['/']);
  }
}