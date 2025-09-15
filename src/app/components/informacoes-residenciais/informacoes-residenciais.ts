import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgxMaskDirective, provideNgxMask } from 'ngx-mask';
import { InformacoesResidenciais as InformacoesResidenciaisModel } from '../../models/formulario.model';
import { CepService } from '../../services/cep';

@Component({
  selector: 'app-informacoes-residenciais',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    NgxMaskDirective
  ],
  providers: [provideNgxMask()],
  templateUrl: './informacoes-residenciais.html',
  styleUrl: './informacoes-residenciais.scss'
})
export class InformacoesResidenciais implements OnInit {
  @Input() dados: InformacoesResidenciaisModel = {
    endereco: '',
    bairro: '',
    cep: '',
    cidade: '',
    estado: ''
  };

  @Output() dadosChange = new EventEmitter<InformacoesResidenciaisModel>();

  form: FormGroup;
  buscandoCep = false;

  constructor(private fb: FormBuilder, private cepService: CepService) {
    this.form = this.fb.group({
      cep: ['', [Validators.required, Validators.minLength(8)]],
      endereco: ['', [Validators.required]],
      bairro: ['', [Validators.required]],
      cidade: ['', [Validators.required]],
      estado: ['', [Validators.required]]
    });
  }

  ngOnInit() {
    this.form.patchValue(this.dados);

    this.form.valueChanges.subscribe(value => {
      if (this.form.valid) {
        this.dadosChange.emit(value);
      }
    });

    // Observa mudanças no CEP para busca automática
    this.form.get('cep')?.valueChanges.subscribe(cep => {
      if (cep && cep.replace(/\D/g, '').length === 8) {
        this.buscarCep(cep);
      }
    });
  }

  buscarCep(cep: string) {
    this.buscandoCep = true;
    this.cepService.buscarCep(cep).subscribe({
      next: (dados) => {
        this.form.patchValue({
          endereco: dados.endereco,
          bairro: dados.bairro,
          cidade: dados.cidade,
          estado: dados.estado
        });
        this.buscandoCep = false;
      },
      error: () => {
        this.buscandoCep = false;
      }
    });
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
    }
    return '';
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.form.get(fieldName);
    return !!(field?.errors && field.touched);
  }
}
