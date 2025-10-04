import { TestBed } from '@angular/core/testing';

import { UpdateSubjectAttendanceService } from './update-subject-attendance.service';

describe('UpdateSubjectAttendanceService', () => {
  let service: UpdateSubjectAttendanceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UpdateSubjectAttendanceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
