import { TestBed } from '@angular/core/testing';


import { PacientesService } from '../pacientes.service';

describe('PacienteService', () => {
  let service: PacientesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PacientesService);

  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
