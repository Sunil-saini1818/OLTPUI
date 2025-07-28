import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FailedTransactionComponent } from './failed-transaction.component';

describe('FailedTransactionComponent', () => {
  let component: FailedTransactionComponent;
  let fixture: ComponentFixture<FailedTransactionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FailedTransactionComponent]
    });
    fixture = TestBed.createComponent(FailedTransactionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
