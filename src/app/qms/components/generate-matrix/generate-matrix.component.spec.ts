import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenerateMatrixComponent } from './generate-matrix.component';

describe('GenerateMatrixComponent', () => {
  let component: GenerateMatrixComponent;
  let fixture: ComponentFixture<GenerateMatrixComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GenerateMatrixComponent]
    });
    fixture = TestBed.createComponent(GenerateMatrixComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
