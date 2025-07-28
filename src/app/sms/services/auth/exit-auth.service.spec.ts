import { TestBed } from '@angular/core/testing';

import { ExitAuthService } from './exit-auth.service';

describe('ExitAuthService', () => {
  let service: ExitAuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ExitAuthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
