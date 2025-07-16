import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmsComponent } from './hms.component';

describe('HmsComponent', () => {
  let component: HmsComponent;
  let fixture: ComponentFixture<HmsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HmsComponent]
    });
    fixture = TestBed.createComponent(HmsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
