import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeGroupAddComponent } from './employee-group-add.component';

describe('EmployeeGroupAddComponent', () => {
  let component: EmployeeGroupAddComponent;
  let fixture: ComponentFixture<EmployeeGroupAddComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EmployeeGroupAddComponent]
    });
    fixture = TestBed.createComponent(EmployeeGroupAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
