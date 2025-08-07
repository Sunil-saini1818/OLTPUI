import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CollegeAdminTreeComponent } from './college-admin-tree.component';

describe('CollegeAdminTreeComponent', () => {
  let component: CollegeAdminTreeComponent;
  let fixture: ComponentFixture<CollegeAdminTreeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CollegeAdminTreeComponent]
    });
    fixture = TestBed.createComponent(CollegeAdminTreeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
