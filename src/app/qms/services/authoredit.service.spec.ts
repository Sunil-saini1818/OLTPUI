import { TestBed } from '@angular/core/testing';

import { AuthoreditService } from './authoredit.service';

describe('AuthoreditService', () => {
  let service: AuthoreditService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthoreditService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
