import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LMSRegistrationComponent } from './lmsregistration.component';

describe('LMSRegistrationComponent', () => {
  let component: LMSRegistrationComponent;
  let fixture: ComponentFixture<LMSRegistrationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LMSRegistrationComponent]
    });
    fixture = TestBed.createComponent(LMSRegistrationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
