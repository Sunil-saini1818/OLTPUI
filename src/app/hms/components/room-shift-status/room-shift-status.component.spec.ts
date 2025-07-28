import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoomShiftStatusComponent } from './room-shift-status.component';

describe('RoomShiftStatusComponent', () => {
  let component: RoomShiftStatusComponent;
  let fixture: ComponentFixture<RoomShiftStatusComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RoomShiftStatusComponent]
    });
    fixture = TestBed.createComponent(RoomShiftStatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
