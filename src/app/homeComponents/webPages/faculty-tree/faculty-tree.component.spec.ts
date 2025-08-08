import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FacultyTreeComponent } from './faculty-tree.component';

describe('FacultyTreeComponent', () => {
  let component: FacultyTreeComponent;
  let fixture: ComponentFixture<FacultyTreeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FacultyTreeComponent]
    });
    fixture = TestBed.createComponent(FacultyTreeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
