import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreatebuiltupareaComponent } from './createbuiltuparea.component';

describe('CreatebuiltupareaComponent', () => {
  let component: CreatebuiltupareaComponent;
  let fixture: ComponentFixture<CreatebuiltupareaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CreatebuiltupareaComponent]
    });
    fixture = TestBed.createComponent(CreatebuiltupareaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
