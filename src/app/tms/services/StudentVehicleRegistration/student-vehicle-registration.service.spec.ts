import { TestBed } from '@angular/core/testing';

import { StudentVehicleService } from './student-vehicle-registration.service';

describe('StudentVehicleRegistrationService', () => {
  let service: StudentVehicleService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StudentVehicleService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
