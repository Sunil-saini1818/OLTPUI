import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HMSAdminComponent } from './hmsadmin.component';

describe('HMSAdminComponent', () => {
  let component: HMSAdminComponent;
  let fixture: ComponentFixture<HMSAdminComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HMSAdminComponent]
    });
    fixture = TestBed.createComponent(HMSAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
