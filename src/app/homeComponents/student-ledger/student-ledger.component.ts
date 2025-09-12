import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-student-ledger',
  templateUrl: './student-ledger.component.html',
  styleUrls: ['./student-ledger.component.css']
})
export class StudentLedgerComponent {
    userId: string | null = null;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.queryParamMap.subscribe(params => {
      this.userId = params.get('userId');
    });
  }
}
