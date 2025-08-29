import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompassionateApplicantComponent } from './compassionate-applicant.component';

describe('CompassionateApplicantComponent', () => {
  let component: CompassionateApplicantComponent;
  let fixture: ComponentFixture<CompassionateApplicantComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CompassionateApplicantComponent]
    });
    fixture = TestBed.createComponent(CompassionateApplicantComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
