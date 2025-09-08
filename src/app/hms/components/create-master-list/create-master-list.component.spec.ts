import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateMasterListComponent } from './create-master-list.component';

describe('CreateMasterListComponent', () => {
  let component: CreateMasterListComponent;
  let fixture: ComponentFixture<CreateMasterListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CreateMasterListComponent]
    });
    fixture = TestBed.createComponent(CreateMasterListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
