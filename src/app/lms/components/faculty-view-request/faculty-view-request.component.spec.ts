import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FacultyViewRequestComponent } from './faculty-view-request.component';

describe('FacultyViewRequestComponent', () => {
  let component: FacultyViewRequestComponent;
  let fixture: ComponentFixture<FacultyViewRequestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FacultyViewRequestComponent]
    });
    fixture = TestBed.createComponent(FacultyViewRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
