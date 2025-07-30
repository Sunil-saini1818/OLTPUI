import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListOfEnquiryComponent } from './list-of-enquiry.component';

describe('ListOfEnquiryComponent', () => {
  let component: ListOfEnquiryComponent;
  let fixture: ComponentFixture<ListOfEnquiryComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ListOfEnquiryComponent]
    });
    fixture = TestBed.createComponent(ListOfEnquiryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
