import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';

export interface Profissao {
  id: number;
  nome: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProfissoesService {

  constructor() { }

  // Simula uma requisição GET para buscar lista de profissões
  obterProfissoes(): Observable<Profissao[]> {
    const profissoes: Profissao[] = [
      { id: 1, nome: 'Desenvolvedor de Software' },
      { id: 2, nome: 'Analista de Sistemas' },
      { id: 3, nome: 'Engenheiro Civil' },
      { id: 4, nome: 'Médico' },
      { id: 5, nome: 'Advogado' },
      { id: 6, nome: 'Professor' },
      { id: 7, nome: 'Contador' },
      { id: 8, nome: 'Arquiteto' },
      { id: 9, nome: 'Designer Gráfico' },
      { id: 10, nome: 'Administrador' },
      { id: 11, nome: 'Enfermeiro' },
      { id: 12, nome: 'Psicólogo' },
      { id: 13, nome: 'Engenheiro de Software' },
      { id: 14, nome: 'Analista de Dados' },
      { id: 15, nome: 'Gerente de Projetos' }
    ];

    // Simula delay de rede (300ms)
    return of(profissoes).pipe(delay(300));
  }
}
