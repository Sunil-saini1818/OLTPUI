import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BusMemberOnStopsComponent } from './bus-member-on-stops.component';

describe('BusMemberOnStopsComponent', () => {
  let component: BusMemberOnStopsComponent;
  let fixture: ComponentFixture<BusMemberOnStopsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BusMemberOnStopsComponent]
    });
    fixture = TestBed.createComponent(BusMemberOnStopsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
