import { TestBed } from '@angular/core/testing';

import { DealerRegService } from './dealer-reg.service';

describe('DealerRegService', () => {
  let service: DealerRegService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DealerRegService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
