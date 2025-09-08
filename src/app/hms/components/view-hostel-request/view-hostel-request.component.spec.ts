import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewHostelRequestComponent } from './view-hostel-request.component';

describe('ViewHostelRequestComponent', () => {
  let component: ViewHostelRequestComponent;
  let fixture: ComponentFixture<ViewHostelRequestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ViewHostelRequestComponent]
    });
    fixture = TestBed.createComponent(ViewHostelRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
