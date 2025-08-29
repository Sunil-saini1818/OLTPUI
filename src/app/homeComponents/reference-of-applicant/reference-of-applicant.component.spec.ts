import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReferenceOfApplicantComponent } from './reference-of-applicant.component';

describe('ReferenceOfApplicantComponent', () => {
  let component: ReferenceOfApplicantComponent;
  let fixture: ComponentFixture<ReferenceOfApplicantComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ReferenceOfApplicantComponent]
    });
    fixture = TestBed.createComponent(ReferenceOfApplicantComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
