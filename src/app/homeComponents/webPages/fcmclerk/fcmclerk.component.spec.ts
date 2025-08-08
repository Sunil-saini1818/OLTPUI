import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FCMClerkComponent } from './fcmclerk.component';

describe('FCMClerkComponent', () => {
  let component: FCMClerkComponent;
  let fixture: ComponentFixture<FCMClerkComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FCMClerkComponent]
    });
    fixture = TestBed.createComponent(FCMClerkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
