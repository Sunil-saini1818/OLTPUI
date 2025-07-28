import { TestBed } from '@angular/core/testing';

import { StatusSarService } from './status-sar.service';

describe('StatusSarService', () => {
  let service: StatusSarService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StatusSarService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
