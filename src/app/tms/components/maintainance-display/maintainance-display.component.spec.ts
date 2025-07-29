import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaintainanceDisplayComponent } from './maintainance-display.component';

describe('MaintainanceDisplayComponent', () => {
  let component: MaintainanceDisplayComponent;
  let fixture: ComponentFixture<MaintainanceDisplayComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MaintainanceDisplayComponent]
    });
    fixture = TestBed.createComponent(MaintainanceDisplayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
