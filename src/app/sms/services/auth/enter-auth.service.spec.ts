import { TestBed } from '@angular/core/testing';

import { EnterAuthService } from './enter-auth.service';

describe('EnterAuthService', () => {
  let service: EnterAuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EnterAuthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
