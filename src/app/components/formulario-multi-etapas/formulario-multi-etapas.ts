import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DadosPessoaisComponent } from '../dados-pessoais/dados-pessoais';
import { InformacoesResidenciais } from '../informacoes-residenciais/informacoes-residenciais';
import { InformacoesProfissionais } from '../informacoes-profissionais/informacoes-profissionais';
import { Resumo } from '../resumo/resumo';
import { FormularioCompleto, DadosPessoais, InformacoesResidenciais as InformacoesResidenciaisModel, InformacoesProfissionais as InformacoesProfissionaisModel } from '../../models/formulario.model';

@Component({
  selector: 'app-formulario-multi-etapas',
  imports: [
    CommonModule,
    DadosPessoaisComponent,
    InformacoesResidenciais,
    InformacoesProfissionais,
    Resumo
  ],
  templateUrl: './formulario-multi-etapas.html',
  styleUrl: './formulario-multi-etapas.scss'
})
export class FormularioMultiEtapasComponent {
  etapaAtual = 1;
  totalEtapas = 4;

  formularioCompleto: FormularioCompleto = {
    dadosPessoais: {
      nomeCompleto: '',
      dataNascimento: '',
      cpf: '',
      telefone: ''
    },
    informacoesResidenciais: {
      endereco: '',
      bairro: '',
      cep: '',
      cidade: '',
      estado: ''
    },
    informacoesProfissionais: {
      profissao: '',
      empresa: '',
      salario: 0
    }
  };

  proximaEtapa() {
    if (this.etapaAtual < this.totalEtapas) {
      this.etapaAtual++;
    }
  }

  etapaAnterior() {
    if (this.etapaAtual > 1) {
      this.etapaAtual--;
    }
  }

  onDadosPessoaisChange(dados: DadosPessoais) {
    this.formularioCompleto.dadosPessoais = dados;
  }

  onInformacoesResidenciaisChange(dados: InformacoesResidenciaisModel) {
    this.formularioCompleto.informacoesResidenciais = dados;
  }

  onInformacoesProfissionaisChange(dados: InformacoesProfissionaisModel) {
    this.formularioCompleto.informacoesProfissionais = dados;
  }

  getProgressPercentage(): number {
    return (this.etapaAtual / this.totalEtapas) * 100;
  }

  getEtapaTitulo(): string {
    switch (this.etapaAtual) {
      case 1: return 'Dados Pessoais';
      case 2: return 'Informações Residenciais';
      case 3: return 'Informações Profissionais';
      case 4: return 'Resumo';
      default: return '';
    }
  }
}
