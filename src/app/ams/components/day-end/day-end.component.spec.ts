import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DayEndComponent } from './day-end.component';

describe('DayEndComponent', () => {
  let component: DayEndComponent;
  let fixture: ComponentFixture<DayEndComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DayEndComponent]
    });
    fixture = TestBed.createComponent(DayEndComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
