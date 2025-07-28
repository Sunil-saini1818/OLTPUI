import { TestBed } from '@angular/core/testing';

import { VisitorExitService } from './visitor-exit.service';

describe('VisitorExitService', () => {
  let service: VisitorExitService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VisitorExitService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
