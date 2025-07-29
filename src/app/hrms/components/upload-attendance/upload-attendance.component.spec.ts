import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UploadAttendanceComponent } from './upload-attendance.component';

describe('UploadAttendanceComponent', () => {
  let component: UploadAttendanceComponent;
  let fixture: ComponentFixture<UploadAttendanceComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UploadAttendanceComponent]
    });
    fixture = TestBed.createComponent(UploadAttendanceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
