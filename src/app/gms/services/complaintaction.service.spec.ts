import { TestBed } from '@angular/core/testing';

import { ComplaintactionService } from './complaintaction.service';

describe('ComplaintactionService', () => {
  let service: ComplaintactionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ComplaintactionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
