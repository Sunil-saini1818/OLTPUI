import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApproveHostelRequestComponent } from './approve-hostel-request.component';

describe('ApproveHostelRequestComponent', () => {
  let component: ApproveHostelRequestComponent;
  let fixture: ComponentFixture<ApproveHostelRequestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ApproveHostelRequestComponent]
    });
    fixture = TestBed.createComponent(ApproveHostelRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
