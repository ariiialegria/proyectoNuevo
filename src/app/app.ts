import { Component, signal } from '@angular/core';
//import { RouterOutlet } from '@angular/router';
import { Aside } from './components/aside/aside';
import { Navegacion } from './components/navegacion/navegacion';
import { Footer } from './components/footer/footer';
import { Main } from './components/main/main';


@Component({
  selector: 'app-root',
  imports: [Aside,Navegacion,Footer,Main],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('proyectoNuevo');
}
