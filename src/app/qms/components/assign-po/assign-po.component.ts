import { Component, OnInit } from '@angular/core';
import { AssignPoService, SarMatrix, SarProgramOutcome } from '../../services/assign-po.service';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-assign-po',
  templateUrl: './assign-po.component.html',
  styleUrls: ['./assign-po.component.css']
})
export class AssignPoComponent implements OnInit {

  matrixList: SarMatrix[] = [];
  programOutcomes: SarProgramOutcome[] = [];

  selectedPOs: SarProgramOutcome[] = [];

  customPOValue = new FormControl('');

  loading = false;
  message = '';

  constructor(private assignPoService: AssignPoService) {}

  ngOnInit() {
    this.loadMatrixList();
    this.loadProgramOutcomes();
  }

  loadMatrixList() {
    this.assignPoService.getSarMatrixList().subscribe(data => {
      this.matrixList = data;
    });
  }

  loadProgramOutcomes() {
    this.assignPoService.getProgramOutcomes().subscribe(data => {
      this.programOutcomes = data;
      this.programOutcomes.forEach(po => po.selected = false);
    });
  }

  toggleSelection(po: SarProgramOutcome) {
    po.selected = !po.selected;
  }

  submitAssign() {
    const selected = this.programOutcomes.filter(po => po.selected);
    if (selected.length === 0) {
      this.message = 'Please select at least one Program Outcome.';
      return;
    }
    this.loading = true;
    this.assignPoService.assignPO(selected).subscribe({
      next: () => {
        this.message = 'Program Outcomes assigned successfully.';
        this.loading = false;
        this.loadProgramOutcomes();
      },
      error: () => {
        this.message = 'Failed to assign Program Outcomes.';
        this.loading = false;
      }
    });
  }

  createCustomPO() {
    const val = this.customPOValue.value;
    if (!val || val.trim() === '') {
      this.message = 'Please enter a value for the Custom PO.';
      return;
    }
    this.loading = true;
    this.assignPoService.createCustomPO(val).subscribe({
      next: () => {
        this.message = 'Custom PO created successfully.';
        this.customPOValue.reset();
        this.loadProgramOutcomes();
        this.loading = false;
      },
      error: () => {
        this.message = 'Failed to create Custom PO.';
        this.loading = false;
      }
    });
  }

  finish() {
    this.loading = true;
    this.assignPoService.finishAssign().subscribe({
      next: () => {
        this.message = 'Finished successfully.';
        this.loading = false;
      },
      error: () => {
        this.message = 'Failed to finish.';
        this.loading = false;
      }
    });
  }
}
