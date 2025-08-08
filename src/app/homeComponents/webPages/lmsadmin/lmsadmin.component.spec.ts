import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LMSAdminComponent } from './lmsadmin.component';

describe('LMSAdminComponent', () => {
  let component: LMSAdminComponent;
  let fixture: ComponentFixture<LMSAdminComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LMSAdminComponent]
    });
    fixture = TestBed.createComponent(LMSAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
