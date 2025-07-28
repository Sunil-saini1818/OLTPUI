import { TestBed } from '@angular/core/testing';

import { AddscheduleService } from './add-schedule.service';

describe('AddscheduleService', () => {
  let service: AddscheduleService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AddscheduleService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
