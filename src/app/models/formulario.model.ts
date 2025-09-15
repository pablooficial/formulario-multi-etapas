export interface DadosPessoais {
  nomeCompleto: string;
  dataNascimento: string;
  cpf: string;
  telefone: string;
}

export interface InformacoesResidenciais {
  endereco: string;
  bairro: string;
  cep: string;
  cidade: string;
  estado: string;
}

export interface InformacoesProfissionais {
  profissao: string;
  empresa: string;
  salario: number;
}

export interface FormularioCompleto {
  dadosPessoais: DadosPessoais;
  informacoesResidenciais: InformacoesResidenciais;
  informacoesProfissionais: InformacoesProfissionais;
}

