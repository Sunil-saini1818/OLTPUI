import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewRoomRequestsComponent } from './view-room-requests.component';

describe('ViewRoomRequestsComponent', () => {
  let component: ViewRoomRequestsComponent;
  let fixture: ComponentFixture<ViewRoomRequestsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ViewRoomRequestsComponent]
    });
    fixture = TestBed.createComponent(ViewRoomRequestsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
