import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OldEnquiriesComponent } from './old-enquiries.component';

describe('OldEnquiriesComponent', () => {
  let component: OldEnquiriesComponent;
  let fixture: ComponentFixture<OldEnquiriesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [OldEnquiriesComponent]
    });
    fixture = TestBed.createComponent(OldEnquiriesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
