import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SemsComponent } from './sems.component';

describe('SemsComponent', () => {
  let component: SemsComponent;
  let fixture: ComponentFixture<SemsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SemsComponent]
    });
    fixture = TestBed.createComponent(SemsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
