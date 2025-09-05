import { Component, OnInit } from '@angular/core';
import { TmsService } from '../../services/tms.service'; // Adjust path
import { AuthService } from 'src/app/homeServices/auth/auth.service'; // Adjust path
import { ActivatedRoute, Router } from '@angular/router';
import { UserSession } from 'src/app/homeInterfaces/userSession'; // Adjust path

interface Faculty {
  empId: string;
  firstName: string;
  lastName: string;
  // Include other fields if needed
}

@Component({
  selector: 'app-faculties-on-route',
  templateUrl: './faculties-on-route.component.html',
  styleUrls: ['./faculties-on-route.component.css']
})
export class FacultiesOnRouteComponent implements OnInit {
  faculties: Faculty[] | null = null;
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
        this.loadFaculties(routeId, String(this.session.cuid.collegeId));
      } else {
        this.errorMessage = 'No route ID provided.';
        this.loading = false;
      }
    });
  }

  loadFaculties(routeId: string, collegeId: string) {
    this.loading = true;
    this.tmsService.getFacultiesOnRoute(routeId, collegeId).subscribe(
      (data: (Faculty | null)[]) => {
        console.log('Fetched faculties:', data);
        // Filter out null entries
        this.faculties = data ? data.filter((item): item is Faculty => item !== null) : [];
        this.totalItems = this.faculties.length;
        this.errorMessage = null;
        this.loading = false;
      },
      error => {
        console.error('Error fetching faculties:', error);
        this.errorMessage = 'Failed to load faculties. Please try again later.';
        this.loading = false;
      }
    );
  }

  // Pagination
  get paginatedFaculties(): Faculty[] {
    if (!this.faculties) return [];
    const start = (this.page - 1) * this.pageSize;
    return this.faculties.slice(start, start + this.pageSize);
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