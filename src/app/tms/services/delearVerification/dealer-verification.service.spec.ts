import { TestBed } from '@angular/core/testing';

import { DealerVerificationService } from './dealer-verification.service';

describe('DealerVerificationService', () => {
  let service: DealerVerificationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DealerVerificationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
