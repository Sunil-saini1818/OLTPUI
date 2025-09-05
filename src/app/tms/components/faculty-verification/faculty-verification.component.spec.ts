import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FacultyVerificationComponent } from './faculty-verification.component';

describe('FacultyVerificationComponent', () => {
  let component: FacultyVerificationComponent;
  let fixture: ComponentFixture<FacultyVerificationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FacultyVerificationComponent]
    });
    fixture = TestBed.createComponent(FacultyVerificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
