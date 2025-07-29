import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CheckSuggestionService } from '../../services/check-suggestion.service';
@Component({
  selector: 'app-check-suggestion',
  templateUrl: './check-suggestion.component.html',
  styleUrls: ['./check-suggestion.component.css']
})
export class CheckSuggestionComponent {
form: FormGroup;
  suggestion: any = null;
  notFound: boolean = false;

  constructor(private fb: FormBuilder, private service: CheckSuggestionService) {
    this.form = this.fb.group({
      sid: ['']
    });
  }

  onSubmit(): void {
    const sid = this.form.value.sid;
    this.service.getSuggestionBySid(sid).subscribe({
      next: (data) => {
        this.suggestion = data;
        this.notFound = false;
      },
      error: () => {
        this.suggestion = null;
        this.notFound = true;
      }
    });
  }
}
