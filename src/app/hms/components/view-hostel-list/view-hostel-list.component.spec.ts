import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewHostelListComponent } from './view-hostel-list.component';

describe('ViewHostelListComponent', () => {
  let component: ViewHostelListComponent;
  let fixture: ComponentFixture<ViewHostelListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ViewHostelListComponent]
    });
    fixture = TestBed.createComponent(ViewHostelListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
