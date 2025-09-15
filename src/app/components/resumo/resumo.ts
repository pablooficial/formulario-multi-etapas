import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormularioCompleto } from '../../models/formulario.model';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

@Component({
  selector: 'app-resumo',
  imports: [CommonModule],
  templateUrl: './resumo.html',
  styleUrl: './resumo.scss'
})
export class Resumo {
  @Input() formulario!: FormularioCompleto;

  async exportarPDF() {
    try {
      // Criar um elemento temporário com o conteúdo do resumo
      const elemento = document.createElement('div');
      elemento.style.padding = '20px';
      elemento.style.fontFamily = 'Arial, sans-serif';
      elemento.style.backgroundColor = 'white';
      elemento.style.width = '800px';
      
      elemento.innerHTML = `
        <div style="text-align: center; margin-bottom: 30px;">
          <h1 style="color: #333; margin-bottom: 10px;">Formulário Multi-etapas</h1>
          <h2 style="color: #666; font-size: 18px;">Resumo das Informações</h2>
        </div>
        
        <div style="margin-bottom: 25px; border: 1px solid #ddd; border-radius: 8px; padding: 15px;">
          <h3 style="color: #007bff; margin-bottom: 15px; border-bottom: 2px solid #007bff; padding-bottom: 5px;">
            📋 Dados Pessoais
          </h3>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
            <div>
              <strong>Nome Completo:</strong><br>
              ${this.formulario.dadosPessoais.nomeCompleto || 'Não informado'}
            </div>
            <div>
              <strong>Data de Nascimento:</strong><br>
              ${this.formulario.dadosPessoais.dataNascimento || 'Não informado'}
            </div>
            <div>
              <strong>CPF:</strong><br>
              ${this.formulario.dadosPessoais.cpf || 'Não informado'}
            </div>
            <div>
              <strong>Telefone:</strong><br>
              ${this.formulario.dadosPessoais.telefone || 'Não informado'}
            </div>
          </div>
        </div>

        <div style="margin-bottom: 25px; border: 1px solid #ddd; border-radius: 8px; padding: 15px;">
          <h3 style="color: #28a745; margin-bottom: 15px; border-bottom: 2px solid #28a745; padding-bottom: 5px;">
            🏠 Informações Residenciais
          </h3>
          <div style="display: grid; grid-template-columns: 1fr 2fr; gap: 15px; margin-bottom: 10px;">
            <div>
              <strong>CEP:</strong><br>
              ${this.formulario.informacoesResidenciais.cep || 'Não informado'}
            </div>
            <div>
              <strong>Endereço:</strong><br>
              ${this.formulario.informacoesResidenciais.endereco || 'Não informado'}
            </div>
          </div>
          <div style="display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 15px;">
            <div>
              <strong>Bairro:</strong><br>
              ${this.formulario.informacoesResidenciais.bairro || 'Não informado'}
            </div>
            <div>
              <strong>Cidade:</strong><br>
              ${this.formulario.informacoesResidenciais.cidade || 'Não informado'}
            </div>
            <div>
              <strong>Estado:</strong><br>
              ${this.formulario.informacoesResidenciais.estado || 'Não informado'}
            </div>
          </div>
        </div>

        <div style="margin-bottom: 25px; border: 1px solid #ddd; border-radius: 8px; padding: 15px;">
          <h3 style="color: #ffc107; margin-bottom: 15px; border-bottom: 2px solid #ffc107; padding-bottom: 5px;">
            💼 Informações Profissionais
          </h3>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
            <div>
              <strong>Profissão:</strong><br>
              ${this.formulario.informacoesProfissionais.profissao || 'Não informado'}
            </div>
            <div>
              <strong>Empresa:</strong><br>
              ${this.formulario.informacoesProfissionais.empresa || 'Não informado'}
            </div>
            <div>
              <strong>Salário:</strong><br>
              ${this.formulario.informacoesProfissionais.salario ? 
                ('R$ ' + this.formulario.informacoesProfissionais.salario.toFixed(2).replace('.', ',')) : 
                'Não informado'}
            </div>
          </div>
        </div>

        <div style="text-align: center; margin-top: 30px; color: #666; font-size: 12px;">
          <p>Documento gerado em ${new Date().toLocaleDateString('pt-BR')} às ${new Date().toLocaleTimeString('pt-BR')}</p>
        </div>
      `;

      // Adicionar o elemento temporariamente ao DOM
      document.body.appendChild(elemento);

      // Converter para canvas
      const canvas = await html2canvas(elemento, {
        scale: 2,
        useCORS: true,
        allowTaint: true
      });

      // Remover o elemento temporário
      document.body.removeChild(elemento);

      // Criar PDF
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      
      const imgWidth = 210; // A4 width in mm
      const pageHeight = 295; // A4 height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;

      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      // Salvar o PDF
      const nomeArquivo = `formulario_${this.formulario.dadosPessoais.nomeCompleto?.replace(/\s+/g, '_') || 'dados'}_${new Date().toISOString().split('T')[0]}.pdf`;
      pdf.save(nomeArquivo);

      // Mostrar mensagem de sucesso
      alert('PDF exportado com sucesso!');
      
    } catch (error) {
      console.error('Erro ao exportar PDF:', error);
      alert('Erro ao exportar PDF. Tente novamente.');
    }
  }
}
