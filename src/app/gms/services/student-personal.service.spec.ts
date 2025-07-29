import { TestBed } from '@angular/core/testing';

import { StudentPersonalService } from './student-personal.service';

describe('StudentPersonalService', () => {
  let service: StudentPersonalService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StudentPersonalService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
