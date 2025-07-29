import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BudgetApproveComponent } from './budget-approve.component';

describe('BudgetApproveComponent', () => {
  let component: BudgetApproveComponent;
  let fixture: ComponentFixture<BudgetApproveComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BudgetApproveComponent]
    });
    fixture = TestBed.createComponent(BudgetApproveComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
