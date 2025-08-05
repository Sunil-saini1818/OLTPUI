import { TestBed } from '@angular/core/testing';

import { StartCollegeService } from './start-college.service';

describe('StartCollegeService', () => {
  let service: StartCollegeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StartCollegeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
