import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnivAcademicTreeComponent } from './univ-academic-tree.component';

describe('UnivAcademicTreeComponent', () => {
  let component: UnivAcademicTreeComponent;
  let fixture: ComponentFixture<UnivAcademicTreeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UnivAcademicTreeComponent]
    });
    fixture = TestBed.createComponent(UnivAcademicTreeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
