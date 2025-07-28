import { TestBed } from '@angular/core/testing';

import { VisitorVehicleService } from './visitor-vehicle.service';

describe('VisitorVehicleService', () => {
  let service: VisitorVehicleService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VisitorVehicleService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
