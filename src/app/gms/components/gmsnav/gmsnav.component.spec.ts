import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GMSNAVComponent } from './gmsnav.component';

describe('GMSNAVComponent', () => {
  let component: GMSNAVComponent;
  let fixture: ComponentFixture<GMSNAVComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GMSNAVComponent]
    });
    fixture = TestBed.createComponent(GMSNAVComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
