import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApproverConsoleComponent } from './approver-console.component';

describe('ApproverConsoleComponent', () => {
  let component: ApproverConsoleComponent;
  let fixture: ComponentFixture<ApproverConsoleComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ApproverConsoleComponent]
    });
    fixture = TestBed.createComponent(ApproverConsoleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
