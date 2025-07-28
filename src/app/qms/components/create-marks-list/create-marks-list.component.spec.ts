import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateMarksListComponent } from './create-marks-list.component';

describe('CreateMarksListComponent', () => {
  let component: CreateMarksListComponent;
  let fixture: ComponentFixture<CreateMarksListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CreateMarksListComponent]
    });
    fixture = TestBed.createComponent(CreateMarksListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
