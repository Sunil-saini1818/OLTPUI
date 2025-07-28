import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewHostelDetailsComponent } from './view-hostel-details.component';

describe('ViewHostelDetailsComponent', () => {
  let component: ViewHostelDetailsComponent;
  let fixture: ComponentFixture<ViewHostelDetailsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ViewHostelDetailsComponent]
    });
    fixture = TestBed.createComponent(ViewHostelDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
