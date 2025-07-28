import { TestBed } from '@angular/core/testing';

import { GraduateAttributesService } from './graduate-attributes.service';

describe('GraduateAttributesService', () => {
  let service: GraduateAttributesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GraduateAttributesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
