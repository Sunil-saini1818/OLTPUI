import { TestBed } from '@angular/core/testing';

import { FileActionServiceService } from './file-action-service.service';

describe('FileActionServiceService', () => {
  let service: FileActionServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FileActionServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
