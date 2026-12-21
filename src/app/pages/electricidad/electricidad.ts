
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-electricidad',
  imports: [CommonModule],
  templateUrl: './electricidad.html',
  styleUrl: './electricidad.css',
})
export class Electricidad {

  mostrarRehabilitacion = false;
  mostrarMegafonia = false;

  mostrarProyectoRehabilitacion(): void {

    this.mostrarRehabilitacion = !this.mostrarRehabilitacion;

  }

  mostrarProyectoMegafonia(): void {

    this.mostrarMegafonia = !this.mostrarMegafonia;

  }

}
