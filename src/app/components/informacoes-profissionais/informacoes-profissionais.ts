import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { InformacoesProfissionais as InformacoesProfissionaisModel } from '../../models/formulario.model';
import { ProfissoesService, Profissao } from '../../services/profissoes';

@Component({
  selector: 'app-informacoes-profissionais',
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './informacoes-profissionais.html',
  styleUrl: './informacoes-profissionais.scss'
})
export class InformacoesProfissionais implements OnInit {
  @Input() dados: InformacoesProfissionaisModel = {
    profissao: '',
    empresa: '',
    salario: 0
  };

  @Output() dadosChange = new EventEmitter<InformacoesProfissionaisModel>();

  form: FormGroup;
  profissoes: Profissao[] = [];
  carregandoProfissoes = false;

  constructor(private fb: FormBuilder, private profissoesService: ProfissoesService) {
    this.form = this.fb.group({
      profissao: ['', [Validators.required]],
      empresa: ['', [Validators.required]],
      salario: [0, [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit() {
    this.form.patchValue(this.dados);
    this.carregarProfissoes();

    this.form.valueChanges.subscribe(value => {
      if (this.form.valid) {
        this.dadosChange.emit(value);
      }
    });
  }

  carregarProfissoes() {
    this.carregandoProfissoes = true;
    this.profissoesService.obterProfissoes().subscribe({
      next: (profissoes) => {
        this.profissoes = profissoes;
        this.carregandoProfissoes = false;
      },
      error: () => {
        this.carregandoProfissoes = false;
      }
    });
  }

  getFieldError(fieldName: string): string {
    const field = this.form.get(fieldName);
    if (field?.errors && field.touched) {
      if (field.errors['required']) {
        return 'Este campo é obrigatório';
      }
      if (field.errors['min']) {
        return 'Valor deve ser maior que zero';
      }
    }
    return '';
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.form.get(fieldName);
    return !!(field?.errors && field.touched);
  }
}
