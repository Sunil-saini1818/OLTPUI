import { TestBed } from '@angular/core/testing';

import { ViewAdviseService } from './view-advise.service';

describe('ViewAdviseService', () => {
  let service: ViewAdviseService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ViewAdviseService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
