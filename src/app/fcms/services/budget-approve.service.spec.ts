import { TestBed } from '@angular/core/testing';

import { BudgetApproveService } from './budget-approve.service';

describe('BudgetApproveService', () => {
  let service: BudgetApproveService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BudgetApproveService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
