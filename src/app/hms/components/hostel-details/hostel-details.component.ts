import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HostelManagerService } from '../../services/hostel-manager.service';
import { HmsService, Hostel } from '../../services/hms.service';

@Component({
  selector: 'app-hostel-details',
  templateUrl: './hostel-details.component.html',
  styleUrls: ['./hostel-details.component.css']
})
export class HostelDetailsComponent implements OnInit {
  hostel: Hostel | undefined;
  error: string | undefined;

  constructor(private route: ActivatedRoute, private hostelService: HmsService, private router: Router) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const id = params['id'];
      if (id) {
        this.hostelService.getHostelById(id).subscribe({
          next: (data) => {
            this.hostel = data;
          },
          error: (err) => {
            this.error = 'Failed to load hostel details.';
            console.error(err);
            this.router.navigate(['/']);
          }
        });
      } else {
        this.error = 'No hostel ID provided.';
        this.router.navigate(['/']);
      }
    });
  }
}