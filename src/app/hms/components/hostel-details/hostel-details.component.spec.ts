import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HostelDetailsComponent } from './hostel-details.component';

describe('HostelDetailsComponent', () => {
  let component: HostelDetailsComponent;
  let fixture: ComponentFixture<HostelDetailsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HostelDetailsComponent]
    });
    fixture = TestBed.createComponent(HostelDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
