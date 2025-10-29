import { TestBed } from '@angular/core/testing';

import { AgregarPacienteService } from './agregar-paciente.service';
import { Login } from 'src/app/shared/model/login';

describe('AgregarPacienteService', () => {
  let service: AgregarPacienteService;
  
  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AgregarPacienteService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

});
