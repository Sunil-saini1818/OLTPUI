import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HmsService, Hostel } from '../../services/hms.service';

@Component({
  selector: 'app-hostel-list',
  templateUrl: './hostel-list.component.html',
  styleUrls: ['./hostel-list.component.css']
})
export class HostelListComponent implements OnInit {
  hostels: Hostel[] = [];

  constructor(private hostelService: HmsService, private router: Router) { }

  ngOnInit(): void {
    this.hostelService.getHostels().subscribe(data => {
      this.hostels = data;
    });
  }

  viewDetails(hostelId: string): void {
    this.router.navigate(['homeMainConsole/hms/hostel-details'], { queryParams: { id: hostelId } });
  }
}