import { TestBed } from '@angular/core/testing';

import { CreateMarksListService } from './create-marks-list.service';

describe('CreateMarksListService', () => {
  let service: CreateMarksListService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CreateMarksListService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
