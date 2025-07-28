import { TestBed } from '@angular/core/testing';

import { ApproverConsoleService } from './approver-console.service';

describe('ApproverConsoleService', () => {
  let service: ApproverConsoleService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ApproverConsoleService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
