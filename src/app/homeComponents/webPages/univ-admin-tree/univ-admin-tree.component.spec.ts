import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnivAdminTreeComponent } from './univ-admin-tree.component';

describe('UnivAdminTreeComponent', () => {
  let component: UnivAdminTreeComponent;
  let fixture: ComponentFixture<UnivAdminTreeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UnivAdminTreeComponent]
    });
    fixture = TestBed.createComponent(UnivAdminTreeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
