import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewAdviserComponent } from './view-adviser.component';

describe('ViewAdviserComponent', () => {
  let component: ViewAdviserComponent;
  let fixture: ComponentFixture<ViewAdviserComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ViewAdviserComponent]
    });
    fixture = TestBed.createComponent(ViewAdviserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
