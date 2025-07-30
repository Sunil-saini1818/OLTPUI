import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EnquiryConfirmationComponent } from './enquiry-confirmation.component';

describe('EnquiryConfirmationComponent', () => {
  let component: EnquiryConfirmationComponent;
  let fixture: ComponentFixture<EnquiryConfirmationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EnquiryConfirmationComponent]
    });
    fixture = TestBed.createComponent(EnquiryConfirmationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
