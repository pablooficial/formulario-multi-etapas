import { TestBed } from '@angular/core/testing';
import { ProfissoesService, Profissao } from './profissoes';

describe('ProfissoesService', () => {
  let service: ProfissoesService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ProfissoesService]
    });
    service = TestBed.inject(ProfissoesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return list of professions', (done) => {
    service.obterProfissoes().subscribe(professions => {
      expect(professions.length).toBeGreaterThan(0);
      expect(professions[0].id).toBeDefined();
      expect(professions[0].nome).toBeDefined();
      
      const nomes = professions.map(p => p.nome);
      expect(nomes).toContain('Desenvolvedor de Software');
      expect(nomes).toContain('Médico');
      done();
    });
  });
});
