import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuccessfulltransactionComponent } from './successfulltransaction.component';

describe('SuccessfulltransactionComponent', () => {
  let component: SuccessfulltransactionComponent;
  let fixture: ComponentFixture<SuccessfulltransactionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SuccessfulltransactionComponent]
    });
    fixture = TestBed.createComponent(SuccessfulltransactionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
