import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewMasterPlanComponent } from './view-master-plan.component';

describe('ViewMasterPlanComponent', () => {
  let component: ViewMasterPlanComponent;
  let fixture: ComponentFixture<ViewMasterPlanComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ViewMasterPlanComponent]
    });
    fixture = TestBed.createComponent(ViewMasterPlanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
