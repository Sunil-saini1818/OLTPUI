import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FacultyAttendanceBydateComponent } from './faculty-attendance-bydate.component';

describe('FacultyAttendanceBydateComponent', () => {
  let component: FacultyAttendanceBydateComponent;
  let fixture: ComponentFixture<FacultyAttendanceBydateComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FacultyAttendanceBydateComponent]
    });
    fixture = TestBed.createComponent(FacultyAttendanceBydateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
