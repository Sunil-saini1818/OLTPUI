import { Component, OnInit } from '@angular/core';
import { Batch } from '../../models/enrollment.model';
import { StudentRegistrationService } from '../../services/student-registration.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-batch-list',
  templateUrl: './batch-list.component.html',
  styleUrls: ['./batch-list.component.css']
})
export class BatchListComponent implements OnInit {
  batches: Batch[] = [];

  constructor(
    private enrollmentService: StudentRegistrationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.enrollmentService.getAllBatches().subscribe(data => {
      this.batches = data;
    });
  }

  onSelectBatch(row: number): void {
    this.enrollmentService.selectBatch(row-1).subscribe(
      response => {
        console.log(response);
        this.router.navigate(['homeMainConsole/core/send-student-list']);
      },
      error => {
        console.error('Selection failed', error);
      }
    );
  }
}