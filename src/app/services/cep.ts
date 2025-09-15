import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';

export interface EnderecoResponse {
  endereco: string;
  bairro: string;
  cidade: string;
  estado: string;
}

@Injectable({
  providedIn: 'root'
})
export class CepService {

  constructor() { }

  // Simula uma requisição POST para buscar dados do CEP
  buscarCep(cep: string): Observable<EnderecoResponse> {
    // Remove caracteres não numéricos do CEP
    const cepLimpo = cep.replace(/\D/g, '');
    
    // Mock de dados baseado no CEP
    const mockData: { [key: string]: EnderecoResponse } = {
      '01310100': {
        endereco: 'Avenida Paulista, 1000',
        bairro: 'Bela Vista',
        cidade: 'São Paulo',
        estado: 'SP'
      },
      '20040020': {
        endereco: 'Rua da Assembleia, 100',
        bairro: 'Centro',
        cidade: 'Rio de Janeiro',
        estado: 'RJ'
      },
      '30112000': {
        endereco: 'Rua da Bahia, 500',
        bairro: 'Centro',
        cidade: 'Belo Horizonte',
        estado: 'MG'
      },
      '40070110': {
        endereco: 'Rua Chile, 200',
        bairro: 'Centro',
        cidade: 'Salvador',
        estado: 'BA'
      },
      '80010000': {
        endereco: 'Rua XV de Novembro, 300',
        bairro: 'Centro',
        cidade: 'Curitiba',
        estado: 'PR'
      }
    };

    // Retorna dados mockados ou dados genéricos se CEP não encontrado
    const resultado = mockData[cepLimpo] || {
      endereco: 'Rua Exemplo, 123',
      bairro: 'Centro',
      cidade: 'Cidade Exemplo',
      estado: 'EX'
    };

    // Simula delay de rede (500ms)
    return of(resultado).pipe(delay(500));
  }
}
