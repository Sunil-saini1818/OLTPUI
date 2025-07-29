import { TestBed } from '@angular/core/testing';

import { SuggestionUserService } from './suggestion-user.service';

describe('SuggestionUserService', () => {
  let service: SuggestionUserService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SuggestionUserService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
