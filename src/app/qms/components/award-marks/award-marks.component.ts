
import { Component } from '@angular/core';
import { AwardMarksService, AwardMark } from '../../services/award-marks.service';

@Component({
  selector: 'app-award-marks',
  templateUrl: './award-marks.component.html',
  styleUrls: ['./award-marks.component.css'],
})
export class AwardMarksComponent {
  inputId!: number | null;
  inputMarks!: number | null;
  inputTemplateID!: number | null;

  marksList: AwardMark[] = [];
  message = '';

  displayedColumns: string[] = ['id', 'marks', 'action'];

  constructor(private awardMarksService: AwardMarksService) {}

  addMark() {
    // Check for null or undefined inputs, allow 0 as valid input
    if (this.inputId !== null && this.inputId !== undefined && this.inputMarks !== null && this.inputMarks !== undefined) {
      this.marksList = [
        ...this.marksList,
        {
          id: this.inputId,
          marks: this.inputMarks,
        },
      ];
      this.inputId = null;
      this.inputMarks = null;
      this.message = '';
    } else {
      this.message = 'Please enter both ID and Marks.';
    }
  }

  submitMarks() {
    if (!this.inputTemplateID) {
      this.message = 'Please enter Template ID.';
      return;
    }
    if (this.marksList.length === 0) {
      this.message = 'Add at least one mark to update.';
      return;
    }

    this.awardMarksService.updateMarks(this.marksList, this.inputTemplateID).subscribe({
      next: () => {
        this.message = 'Marks updated successfully!';
        this.marksList = [];
        this.inputTemplateID = null;
      },
      error: (err) => {
        this.message = 'Failed to update marks.';
        console.error(err);
      },
    });
  }

  removeMark(index: number) {
    this.marksList.splice(index, 1);
    // Optionally trigger change detection by reassigning the array
    this.marksList = [...this.marksList];
  }
}
