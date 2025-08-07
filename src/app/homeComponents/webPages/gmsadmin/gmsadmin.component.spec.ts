import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GMSAdminComponent } from './gmsadmin.component';

describe('GMSAdminComponent', () => {
  let component: GMSAdminComponent;
  let fixture: ComponentFixture<GMSAdminComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GMSAdminComponent]
    });
    fixture = TestBed.createComponent(GMSAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
