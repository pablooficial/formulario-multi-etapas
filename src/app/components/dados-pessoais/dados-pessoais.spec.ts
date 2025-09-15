import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { DadosPessoaisComponent } from './dados-pessoais';

describe('DadosPessoaisComponent', () => {
  let component: DadosPessoaisComponent;
  let fixture: ComponentFixture<DadosPessoaisComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DadosPessoaisComponent, ReactiveFormsModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DadosPessoaisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize form with empty values', () => {
    expect(component.form.get('nomeCompleto')?.value).toBe('');
    expect(component.form.get('dataNascimento')?.value).toBe('');
    expect(component.form.get('cpf')?.value).toBe('');
    expect(component.form.get('telefone')?.value).toBe('');
  });

  it('should validate required fields', () => {
    const form = component.form;
    expect(form.valid).toBeFalsy();
    
    form.patchValue({
      nomeCompleto: 'João Silva',
      dataNascimento: '1990-01-01',
      cpf: '11144477735',
      telefone: '11999887766'
    });
    
    expect(form.valid).toBeTruthy();
  });

  it('should validate CPF format', () => {
    const cpfControl = component.form.get('cpf');
    
    cpfControl?.setValue('123');
    expect(cpfControl?.hasError('invalidCpf')).toBeTruthy();
    
    cpfControl?.setValue('11144477735');
    expect(cpfControl?.hasError('invalidCpf')).toBeFalsy();
  });
});
