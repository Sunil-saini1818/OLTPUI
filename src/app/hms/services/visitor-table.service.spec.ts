import { TestBed } from '@angular/core/testing';

import { VisitorTableService } from './visitor-table.service';

describe('VisitorTableService', () => {
  let service: VisitorTableService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VisitorTableService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
