import { TestBed } from '@angular/core/testing';

import { GeneratePoRowService } from './generate-po-row.service';

describe('GeneratePoRowService', () => {
  let service: GeneratePoRowService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GeneratePoRowService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
