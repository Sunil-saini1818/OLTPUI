import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateFloorInfoComponent } from './create-floor-info.component';

describe('CreateFloorInfoComponent', () => {
  let component: CreateFloorInfoComponent;
  let fixture: ComponentFixture<CreateFloorInfoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CreateFloorInfoComponent]
    });
    fixture = TestBed.createComponent(CreateFloorInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
