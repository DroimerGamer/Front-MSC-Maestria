import { TestBed } from '@angular/core/testing';

import { LoginService } from './login.service';
import { Resplogin } from 'src/app/shared/model/resplogin';
import { Login } from 'src/app/shared/model/login';

describe('LoginService', () => {
  let service: LoginService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LoginService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
  
});
