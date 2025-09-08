import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-create-master-list',
  templateUrl: './create-master-list.component.html',
  styleUrls: ['./create-master-list.component.css']
})
export class CreateMasterListComponent implements OnInit {
  hostelId: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.hostelId = params['hostelId'] || 'N/A';
      console.log('Received hostelId:', this.hostelId);
    });
  }

  goBack() {
    this.router.navigate(['homeMainConsole/hms/view-hostel-request']);
  }
}