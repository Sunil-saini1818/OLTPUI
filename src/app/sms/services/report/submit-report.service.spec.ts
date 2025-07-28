import { TestBed } from '@angular/core/testing';

import { SubmitReportService } from './submit-report.service';

describe('SubmitReportService', () => {
  let service: SubmitReportService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SubmitReportService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
