import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewWinnerListComponent } from './view-winner-list.component';

describe('ViewWinnerListComponent', () => {
  let component: ViewWinnerListComponent;
  let fixture: ComponentFixture<ViewWinnerListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ViewWinnerListComponent]
    });
    fixture = TestBed.createComponent(ViewWinnerListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
