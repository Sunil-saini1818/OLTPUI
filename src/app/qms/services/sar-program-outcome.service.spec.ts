import { TestBed } from '@angular/core/testing';

import { SarProgramOutcomeService } from './sar-program-outcome.service';

describe('SarProgramOutcomeService', () => {
  let service: SarProgramOutcomeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SarProgramOutcomeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
