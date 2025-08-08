import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HMSFacilityAdminComponent } from './hmsfacility-admin.component';

describe('HMSFacilityAdminComponent', () => {
  let component: HMSFacilityAdminComponent;
  let fixture: ComponentFixture<HMSFacilityAdminComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HMSFacilityAdminComponent]
    });
    fixture = TestBed.createComponent(HMSFacilityAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
