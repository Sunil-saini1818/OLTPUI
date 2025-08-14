import { TestBed } from '@angular/core/testing';

import { BuiltupareaService } from './builtuparea.service';

describe('BuiltupareaService', () => {
  let service: BuiltupareaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BuiltupareaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
