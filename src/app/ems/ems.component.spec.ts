import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmsComponent } from './ems.component';

describe('EmsComponent', () => {
  let component: EmsComponent;
  let fixture: ComponentFixture<EmsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EmsComponent]
    });
    fixture = TestBed.createComponent(EmsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
