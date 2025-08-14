import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewProgramsComponent } from './view-programs.component';

describe('ViewProgramsComponent', () => {
  let component: ViewProgramsComponent;
  let fixture: ComponentFixture<ViewProgramsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ViewProgramsComponent]
    });
    fixture = TestBed.createComponent(ViewProgramsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
