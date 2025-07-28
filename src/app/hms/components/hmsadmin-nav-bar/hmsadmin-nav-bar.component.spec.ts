import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmsAdminNavBarComponent } from './hmsadmin-nav-bar.component';

describe('HMSAdminNavBarComponent', () => {
  let component: HmsAdminNavBarComponent;
  let fixture: ComponentFixture<HmsAdminNavBarComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HmsAdminNavBarComponent]
    });
    fixture = TestBed.createComponent(HmsAdminNavBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
