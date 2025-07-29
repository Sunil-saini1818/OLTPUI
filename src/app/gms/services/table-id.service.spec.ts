import { TestBed } from '@angular/core/testing';

import { TableIdService } from './table-id.service';

describe('TableIdService', () => {
  let service: TableIdService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TableIdService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
