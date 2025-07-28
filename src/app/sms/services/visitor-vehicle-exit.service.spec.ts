import { TestBed } from '@angular/core/testing';

import { VisitorVehicleExitService } from './visitor-vehicle-exit.service';

describe('VisitorVehicleExitService', () => {
  let service: VisitorVehicleExitService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VisitorVehicleExitService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
