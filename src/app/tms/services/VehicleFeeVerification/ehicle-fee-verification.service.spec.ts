import { TestBed } from '@angular/core/testing';

import { EhicleFeeVerificationService } from './ehicle-fee-verification.service';

describe('EhicleFeeVerificationService', () => {
  let service: EhicleFeeVerificationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EhicleFeeVerificationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
