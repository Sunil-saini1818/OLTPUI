import { TestBed } from '@angular/core/testing';

import { NotigicationService } from './notigication.service';

describe('NotigicationService', () => {
  let service: NotigicationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NotigicationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
