import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateSubjectAttendanceComponent } from './update-subject-attendance.component';

describe('UpdateSubjectAttendanceComponent', () => {
  let component: UpdateSubjectAttendanceComponent;
  let fixture: ComponentFixture<UpdateSubjectAttendanceComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UpdateSubjectAttendanceComponent]
    });
    fixture = TestBed.createComponent(UpdateSubjectAttendanceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
