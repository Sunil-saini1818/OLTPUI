import { TestBed } from '@angular/core/testing';

import { GetdealersService } from './getdealers.service';

describe('GetdealersService', () => {
  let service: GetdealersService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GetdealersService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
