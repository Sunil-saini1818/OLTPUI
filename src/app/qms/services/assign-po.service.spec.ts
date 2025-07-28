import { TestBed } from '@angular/core/testing';

import { AssignPoService } from './assign-po.service';

describe('AssignPOService', () => {
  let service: AssignPoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AssignPoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
