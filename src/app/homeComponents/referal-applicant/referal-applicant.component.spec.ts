import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReferalApplicantComponent } from './referal-applicant.component';

describe('ReferalApplicantComponent', () => {
  let component: ReferalApplicantComponent;
  let fixture: ComponentFixture<ReferalApplicantComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ReferalApplicantComponent]
    });
    fixture = TestBed.createComponent(ReferalApplicantComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
