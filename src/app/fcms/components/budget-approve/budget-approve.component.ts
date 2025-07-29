import { Component, OnInit } from '@angular/core';
import { BudgetApproveService, BudgetReq } from '../../services/budget-approve.service';

@Component({
  selector: 'app-budget-approve',
  templateUrl: './budget-approve.component.html',
  styleUrls: ['./budget-approve.component.css']
})
export class BudgetApproveComponent implements OnInit {
  departments: string[] = ['CSE', 'IT', '1'];
  selectedDept: string = '';
  budgetRequests: BudgetReq[] = [];

  constructor(private service: BudgetApproveService) {}

  ngOnInit(): void {
    console.log('Departments initialized:', this.departments);
  }

  onDeptChange(): void {
    console.log('Selected department:', this.selectedDept);
  }

  viewRequests(): void {
    if (!this.selectedDept) return;

    this.service.getBudgetRequests(this.selectedDept).subscribe({
      next: (data: BudgetReq[]) => {
        this.budgetRequests = data;
        console.log('Budget data loaded:', data);
      },
      error: (err: any) => {
        console.error('Failed to load data:', err);
      }
    });
  }

  approve(request: BudgetReq): void {
    if (!confirm(`Approve request ID ${request.reqId}?`)) return;

    this.service.approveRequest(request).subscribe({
      next: () => {
        alert(`Request ${request.reqId} approved`);
        this.budgetRequests = this.budgetRequests.filter(r => r.reqId !== request.reqId);
      },
      error: (err) => {
        console.error(`Approval for request ${request.reqId} failed:`, err);
      }
    });
  }

  reject(request: BudgetReq): void {
    const reason = prompt(`Enter reason to reject request ID ${request.reqId}:`);
    if (!reason) return;

    request.reason = reason;

    this.service.rejectRequest(request).subscribe({
      next: (res: any) => {
        alert(`Request ${request.reqId} rejected: ${res.message}`);
        this.budgetRequests = this.budgetRequests.filter(r => r.reqId !== request.reqId);
      },
      error: (err: any) => {
        console.error(`Rejection for request ${request.reqId} failed:`, err);
        alert(`Failed to reject request ${request.reqId}`);
      }
    });
  }

  approveAll(): void {
    if (!confirm('Are you sure you want to approve ALL requests?')) return;

    for (const request of this.budgetRequests) {
      this.approve(request);
    }
  }
}
