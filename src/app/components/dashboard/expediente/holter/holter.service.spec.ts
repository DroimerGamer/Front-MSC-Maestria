import { TestBed } from '@angular/core/testing';

import { HolterService } from './holter.service';

describe('HolterService', () => {
  let service: HolterService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HolterService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
