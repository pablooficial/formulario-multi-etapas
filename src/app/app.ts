import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormularioMultiEtapasComponent } from './components/formulario-multi-etapas/formulario-multi-etapas';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormularioMultiEtapasComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('formulario-multi-etapas');
}
