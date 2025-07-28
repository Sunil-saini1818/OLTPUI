import { Component } from '@angular/core';
import { SarProgramOutcome, SarProgramOutcomeService } from '../../services/sar-program-outcome.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-program-outcome',
  templateUrl: './program-outcome.component.html',
  styleUrls: ['./program-outcome.component.css']
})
export class ProgramOutcomeComponent {
  numberOfPOs = 0;
  poList: SarProgramOutcome[] = [];

  constructor(
    private poService: SarProgramOutcomeService,
    private snackBar: MatSnackBar
  ) {}

  generatePOs(): void {
    this.poList = [];
    for (let i = 1; i <= this.numberOfPOs; i++) {
      this.poList.push({
        id: undefined,  // Must be filled manually
        pNo: `P0${i}`,
        value: ''
      });
    }
  }

  // submitPOs(): void {
  //   // Validate all fields
  //   const hasInvalidPO = this.poList.some(po => po.id == null || po.value.trim() === '');
  //   if (hasInvalidPO) {
  //     this.snackBar.open('Please enter a valid ID and PO value for each entry.', 'Close', { duration: 3000 });
  //     return;
  //   }

  //   // Check for duplicate IDs before sending to backend
  //   const idSet = new Set();
  //   for (let po of this.poList) {
  //     if (idSet.has(po.id)) {
  //       this.snackBar.open(`Duplicate ID found: ${po.id}`, 'Close', { duration: 3000 });
  //       return;
  //     }
  //     idSet.add(po.id);
  //   }

  //   // Submit to backend
  //   this.poService.createSarProgramOutcome(this.poList).subscribe({
  //     next: () => {
  //       this.snackBar.open('POs submitted successfully!', 'Close', { duration: 3000 });
  //       this.poList = [];
  //       this.numberOfPOs = 0;
  //     },
  //     error: () => {
  //       this.snackBar.open('Failed to submit POs.', 'Close', { duration: 3000 });
  //     }
  //   });
  // }

  submitPOs(): void {
  if (this.poList.some(po => !po.value.trim() || po.id == null)) {
    this.snackBar.open('Please fill in all PO values and IDs.', 'Close', { duration: 3000 });
    return;
  }

  this.poService.createSarProgramOutcome(this.poList).subscribe({
    next: (res) => {
      console.log('Backend response:', res);
      this.snackBar.open('POs submitted successfully!', 'Close', { duration: 3000 });
      this.poList = [];
      this.numberOfPOs = 0;
    },
    error: (err) => {
      console.error('Submission failed:', err);
      this.snackBar.open('Failed to submit POs.', 'Close', { duration: 3000 });
    }
  });
}

}
