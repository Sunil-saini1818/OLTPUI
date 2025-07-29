import { TestBed } from '@angular/core/testing';

import { VehicleFeeVerificationService } from './vehicle-fee-verification.service';
  let service: VehicleFeeVerificationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VehicleFeeVerificationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

