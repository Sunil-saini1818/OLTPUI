import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HRMSAdminComponent } from './hrmsadmin.component';

describe('HRMSAdminComponent', () => {
  let component: HRMSAdminComponent;
  let fixture: ComponentFixture<HRMSAdminComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HRMSAdminComponent]
    });
    fixture = TestBed.createComponent(HRMSAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
