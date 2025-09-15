import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormularioMultiEtapasComponent } from './formulario-multi-etapas';

describe('FormularioMultiEtapasComponent', () => {
  let component: FormularioMultiEtapasComponent;
  let fixture: ComponentFixture<FormularioMultiEtapasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormularioMultiEtapasComponent, HttpClientTestingModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormularioMultiEtapasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with first step', () => {
    expect(component.etapaAtual).toBe(1);
  });

  it('should navigate to next step', () => {
    component.proximaEtapa();
    expect(component.etapaAtual).toBe(2);
  });

  it('should navigate to previous step', () => {
    component.etapaAtual = 2;
    component.etapaAnterior();
    expect(component.etapaAtual).toBe(1);
  });

  it('should not go below step 1', () => {
    component.etapaAtual = 1;
    component.etapaAnterior();
    expect(component.etapaAtual).toBe(1);
  });

  it('should not go above step 4', () => {
    component.etapaAtual = 4;
    component.proximaEtapa();
    expect(component.etapaAtual).toBe(4);
  });
});
