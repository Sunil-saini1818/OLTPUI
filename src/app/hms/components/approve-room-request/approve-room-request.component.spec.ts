import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApproveRoomRequestComponent } from './approve-room-request.component';

describe('ApproveRoomRequestComponent', () => {
  let component: ApproveRoomRequestComponent;
  let fixture: ComponentFixture<ApproveRoomRequestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ApproveRoomRequestComponent]
    });
    fixture = TestBed.createComponent(ApproveRoomRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
