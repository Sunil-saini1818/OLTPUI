import { TestBed } from '@angular/core/testing';

import { VehicleMaintainanceService } from './vehicle-maintainance.service';

describe('VehicleMaintainanceService', () => {
  let service: VehicleMaintainanceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VehicleMaintainanceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
