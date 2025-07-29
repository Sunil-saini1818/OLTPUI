import { TestBed } from '@angular/core/testing';

import { CheckSuggestionService } from './check-suggestion.service';

describe('CheckSuggestionService', () => {
  let service: CheckSuggestionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CheckSuggestionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
