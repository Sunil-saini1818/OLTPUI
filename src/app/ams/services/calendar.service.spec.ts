import { TestBed } from '@angular/core/testing';
import { CollegeCalendarService } from './calendar.service';

describe('CalendarService', () => {
  let service: CollegeCalendarService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CollegeCalendarService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
