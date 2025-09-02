import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TmsDetailsComponent } from './tms-details.component';

describe('TmsDetailsComponent', () => {
  let component: TmsDetailsComponent;
  let fixture: ComponentFixture<TmsDetailsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TmsDetailsComponent]
    });
    fixture = TestBed.createComponent(TmsDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
