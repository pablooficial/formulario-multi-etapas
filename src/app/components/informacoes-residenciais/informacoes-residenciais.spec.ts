import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InformacoesResidenciais } from './informacoes-residenciais';

describe('InformacoesResidenciais', () => {
  let component: InformacoesResidenciais;
  let fixture: ComponentFixture<InformacoesResidenciais>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InformacoesResidenciais]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InformacoesResidenciais);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
