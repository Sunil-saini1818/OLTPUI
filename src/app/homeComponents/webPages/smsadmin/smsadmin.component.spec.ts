import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SMSAdminComponent } from './smsadmin.component';

describe('SMSAdminComponent', () => {
  let component: SMSAdminComponent;
  let fixture: ComponentFixture<SMSAdminComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SMSAdminComponent]
    });
    fixture = TestBed.createComponent(SMSAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
