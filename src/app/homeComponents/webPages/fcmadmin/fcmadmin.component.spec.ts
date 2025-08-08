import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FCMAdminComponent } from './fcmadmin.component';

describe('FCMAdminComponent', () => {
  let component: FCMAdminComponent;
  let fixture: ComponentFixture<FCMAdminComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FCMAdminComponent]
    });
    fixture = TestBed.createComponent(FCMAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
