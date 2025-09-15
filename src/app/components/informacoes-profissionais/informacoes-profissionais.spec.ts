import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InformacoesProfissionais } from './informacoes-profissionais';

describe('InformacoesProfissionais', () => {
  let component: InformacoesProfissionais;
  let fixture: ComponentFixture<InformacoesProfissionais>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InformacoesProfissionais]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InformacoesProfissionais);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
