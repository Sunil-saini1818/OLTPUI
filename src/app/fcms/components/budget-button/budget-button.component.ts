import { Component, OnInit } from '@angular/core';
import { BudgetService, BudgetReq } from 'src/app/fcms/services/budget.service';

@Component({
  selector: 'app-budget-button',
  templateUrl: './budget-button.component.html',
  styleUrls: ['./budget-button.component.css']
})
export class BudgetButtonComponent implements OnInit {
  budgetData: BudgetReq = {
    id: 10,
    department: 'IT',
    status: 'PENDING',
    infrastructure: 1213420,
    library: 113210,
    labEquip: 213410,
    labConsume: 134120,
    salary: 1243120,
    maintenance: 12313130,
    research: 352320,
    travel: 1414120,
    misc: 422520,
    other: 243450
  };

  budgetFields = [
    { label: 'Infrastructure', key: 'infrastructure' },
    { label: 'Library', key: 'library' },
    { label: 'Lab Equipment', key: 'labEquip' },
    { label: 'Lab Consumables', key: 'labConsume' },
    { label: 'Salary', key: 'salary' },
    { label: 'Maintenance', key: 'maintenance' },
    { label: 'Research', key: 'research' },
    { label: 'Travel', key: 'travel' },
    { label: 'Miscellaneous', key: 'misc' },
    { label: 'Other', key: 'other' }
  ];

  constructor(private budgetService: BudgetService) {}

 ngOnInit(): void {
  this.budgetService.getBudgetRequestsByDepartment('1').subscribe({
    next: (data: BudgetReq[]) => {
      if (data && data.length > 0) {
        this.budgetData = data[0]; // Load first request
      }
    },
    error: (err: any) => {
      console.error('Error fetching budget data:', err);
    }
  });
}


  onApprove(): void {
    console.log('Budget approved');
  }

  onReject(): void {
    console.log('Budget rejected');
  }
}
