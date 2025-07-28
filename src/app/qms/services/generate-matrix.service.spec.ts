import { TestBed } from '@angular/core/testing';

import { GenerateMatrixService } from './generate-matrix.service';

describe('GenerateMatrixService', () => {
  let service: GenerateMatrixService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GenerateMatrixService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
