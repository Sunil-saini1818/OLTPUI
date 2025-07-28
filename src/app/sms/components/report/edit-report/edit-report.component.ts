import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EditReportService, SecurityReport } from 'src/app/sms/services/report/edit-report.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-edit-report',
  templateUrl: './edit-report.component.html',
  styleUrls: ['./edit-report.component.css']
})
export class EditReportComponent implements OnInit {
  editForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private editReportService: EditReportService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.editForm = this.fb.group({
      reportId: ['', Validators.required],
      reportType: ['', Validators.required],
      reportData: [''],
      date: ['', Validators.required],

      staffReportId: [''],
      visitorReportId: [''],
      regVehicleReportId: [''],
      staffVehicleReportId: [''],
      visitorVehicleReportId: [''],
      studentReportId: [''],
      adminResponse: [''],
      authType: ['']
    });

    const navigation = this.router.getCurrentNavigation();
    const state = navigation?.extras?.state as { report?: SecurityReport };

    if (state?.report) {
      const report = state.report;

      this.editForm.patchValue({
        ...report,
        staffReportId: report.staffReportId?.employeeId || '',
        visitorReportId: report.visitorReportId?.visitorId || '',
        regVehicleReportId: report.regVehicleReportId?.vehicleId || '',
        staffVehicleReportId: report.staffVehicleReportId?.vehicleId || '',
        visitorVehicleReportId: report.visitorVehicleReportId?.vehicleId || '',
        studentReportId: report.studentReportId?.studentId || '',
        date: report.date?.substring(0, 10)
      });
    }
  }

  onSubmit(): void {
    if (this.editForm.invalid) {
      this.editForm.markAllAsTouched();
      return;
    }

    const formValue = this.editForm.value;

    const report: SecurityReport = {
      reportId: formValue.reportId,
      reportType: formValue.reportType,
      reportData: formValue.reportData,
      date: formValue.date,
      adminResponse: formValue.adminResponse,
      authType: formValue.authType,

      staffReportId: formValue.staffReportId ? { employeeId: formValue.staffReportId } : null,
      visitorReportId: formValue.visitorReportId ? { visitorId: formValue.visitorReportId } : null,
      regVehicleReportId: formValue.regVehicleReportId ? { vehicleId: formValue.regVehicleReportId } : null,
      staffVehicleReportId: formValue.staffVehicleReportId ? { vehicleId: formValue.staffVehicleReportId } : null,
      visitorVehicleReportId: formValue.visitorVehicleReportId ? { vehicleId: formValue.visitorVehicleReportId } : null,
      studentReportId: formValue.studentReportId ? { studentId: formValue.studentReportId } : null
    };

    this.editReportService.updateReport(report).subscribe({
      next: () => {
        alert('✅ Report updated successfully');
        this.router.navigate(['/reports']);
      },
      error: () => {
        alert('❌ Failed to update report');
      }
    });
  }
}
