import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StatusSarComponent } from './status-sar.component';

describe('StatusSarComponent', () => {
  let component: StatusSarComponent;
  let fixture: ComponentFixture<StatusSarComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [StatusSarComponent]
    });
    fixture = TestBed.createComponent(StatusSarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
