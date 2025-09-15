import { TestBed } from '@angular/core/testing';
import { CepService } from './cep';

describe('CepService', () => {
  let service: CepService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [CepService]
    });
    service = TestBed.inject(CepService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return mock data for valid CEP', (done) => {
    const mockCep = '01310100';

    service.buscarCep(mockCep).subscribe(response => {
      expect(response).toBeDefined();
      expect(response.endereco).toBeDefined();
      expect(response.bairro).toBeDefined();
      expect(response.cidade).toBeDefined();
      expect(response.estado).toBeDefined();
      done();
    });
  });
});
