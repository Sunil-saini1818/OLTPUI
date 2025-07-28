import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RequestNewHostelComponent } from './request-new-hostel.component';

describe('RequestNewHostelComponent', () => {
  let component: RequestNewHostelComponent;
  let fixture: ComponentFixture<RequestNewHostelComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RequestNewHostelComponent]
    });
    fixture = TestBed.createComponent(RequestNewHostelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
