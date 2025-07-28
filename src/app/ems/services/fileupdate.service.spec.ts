import { TestBed } from '@angular/core/testing';

import { FileupdateService } from './fileupdate.service';

describe('FileupdateService', () => {
  let service: FileupdateService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FileupdateService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
