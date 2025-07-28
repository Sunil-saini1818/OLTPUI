import { TestBed } from '@angular/core/testing';

import { AddSurveyComponentService } from './add-survey-component.service';

describe('AddSurveyComponentService', () => {
  let service: AddSurveyComponentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AddSurveyComponentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
