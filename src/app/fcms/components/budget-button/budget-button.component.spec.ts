import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BudgetButtonComponent } from './budget-button.component';
import { By } from '@angular/platform-browser';

describe('BudgetButtonComponent', () => {
  let component: BudgetButtonComponent;
  let fixture: ComponentFixture<BudgetButtonComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BudgetButtonComponent]
    });
    fixture = TestBed.createComponent(BudgetButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render all budget items', () => {
    const rows = fixture.nativeElement.querySelectorAll('.budget-table tr');
    expect(rows.length).toBe(component.budgetFields.length);
  });

  it('should call onApprove when Approve button is clicked', () => {
    spyOn(component, 'onApprove');
    const button = fixture.debugElement.query(By.css('.approve'));
    button.nativeElement.click();
    expect(component.onApprove).toHaveBeenCalled();
  });

  it('should call onReject when Reject button is clicked', () => {
    spyOn(component, 'onReject');
    const button = fixture.debugElement.query(By.css('.reject'));
    button.nativeElement.click();
    expect(component.onReject).toHaveBeenCalled();
  });
});
