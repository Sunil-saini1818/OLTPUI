import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddfiletotemplateComponent } from './addfiletotemplate.component';

describe('AddfiletotemplateComponent', () => {
  let component: AddfiletotemplateComponent;
  let fixture: ComponentFixture<AddfiletotemplateComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddfiletotemplateComponent]
    });
    fixture = TestBed.createComponent(AddfiletotemplateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
