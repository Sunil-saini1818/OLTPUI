import { TestBed } from '@angular/core/testing';

import { SarService } from './sar.service';

describe('SarService', () => {
  let service: SarService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SarService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
