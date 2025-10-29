import { TestBed } from '@angular/core/testing';

import { DatosGeneticosService } from './datos-geneticos.service';

describe('DatosGeneticosService', () => {
  let service: DatosGeneticosService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DatosGeneticosService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
