import { TestBed } from '@angular/core/testing';

import { CreateblockService } from './createblock.service';

describe('CreateblockService', () => {
  let service: CreateblockService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CreateblockService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
