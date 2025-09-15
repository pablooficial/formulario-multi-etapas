import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgxMaskDirective, provideNgxMask } from 'ngx-mask';
import { DadosPessoais } from '../../models/formulario.model';

@Component({
  selector: 'app-dados-pessoais',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    NgxMaskDirective
  ],
  providers: [provideNgxMask()],
  templateUrl: './dados-pessoais.html',
  styleUrl: './dados-pessoais.scss'
})
export class DadosPessoaisComponent implements OnInit {
  @Input() dados: DadosPessoais = {
    nomeCompleto: '',
    dataNascimento: '',
    cpf: '',
    telefone: ''
  };

  @Output() dadosChange = new EventEmitter<DadosPessoais>();

  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      nomeCompleto: ['', [Validators.required, Validators.minLength(3)]],
      dataNascimento: ['', [Validators.required]],
      cpf: ['', [Validators.required, this.cpfValidator]],
      telefone: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  ngOnInit() {
    // Preenche o formulário com os dados existentes
    this.form.patchValue(this.dados);

    // Emite mudanças quando o formulário é alterado
    this.form.valueChanges.subscribe(value => {
      if (this.form.valid) {
        this.dadosChange.emit(value);
      }
    });
  }

  // Validador personalizado para CPF
  cpfValidator(control: any) {
    const cpf = control.value?.replace(/\D/g, '');

    if (!cpf || cpf.length !== 11) {
      return { cpfInvalido: true };
    }

    // Verifica se todos os dígitos são iguais
    if (/^(\d)\1{10}$/.test(cpf)) {
      return { cpfInvalido: true };
    }

    // Validação dos dígitos verificadores
    let soma = 0;
    for (let i = 0; i < 9; i++) {
      soma += parseInt(cpf.charAt(i)) * (10 - i);
    }
    let resto = 11 - (soma % 11);
    let digito1 = resto < 2 ? 0 : resto;

    if (parseInt(cpf.charAt(9)) !== digito1) {
      return { cpfInvalido: true };
    }

    soma = 0;
    for (let i = 0; i < 10; i++) {
      soma += parseInt(cpf.charAt(i)) * (11 - i);
    }
    resto = 11 - (soma % 11);
    let digito2 = resto < 2 ? 0 : resto;

    if (parseInt(cpf.charAt(10)) !== digito2) {
      return { cpfInvalido: true };
    }

    return null;
  }

  getFieldError(fieldName: string): string {
    const field = this.form.get(fieldName);
    if (field?.errors && field.touched) {
      if (field.errors['required']) {
        return 'Este campo é obrigatório';
      }
      if (field.errors['minlength']) {
        return `Mínimo de ${field.errors['minlength'].requiredLength} caracteres`;
      }
      if (field.errors['cpfInvalido']) {
        return 'CPF inválido';
      }
    }
    return '';
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.form.get(fieldName);
    return !!(field?.errors && field.touched);
  }
}
