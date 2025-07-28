import { TestBed } from '@angular/core/testing';

import { AwardMarksService } from './award-marks.service';

describe('AwardMarksService', () => {
  let service: AwardMarksService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AwardMarksService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
