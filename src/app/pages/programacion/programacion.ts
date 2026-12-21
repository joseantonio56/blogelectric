
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-programacion',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './programacion.html',
  styleUrl: './programacion.css',
})
export class Programacion {

  // PROYECTOS PRINCIPALES
  mostrarVentasBar = false;
  mostrarBlogElectric = false;

  // APARTADOS DE VENTASBAR
  mostrarDashboard = false;
  mostrarCobro = false;
  mostrarComandas = false;

  // ABRIR Y CERRAR VENTASBAR
  mostrarProyectoVentasBar(): void {
    this.mostrarVentasBar = !this.mostrarVentasBar;

    if (!this.mostrarVentasBar) {
      this.mostrarDashboard = false;
      this.mostrarCobro = false;
      this.mostrarComandas = false;
    }
  }

  // ABRIR Y CERRAR BLOGELECTRIC
  mostrarProyectoBlogElectric(): void {
    this.mostrarBlogElectric = !this.mostrarBlogElectric;
  }

  // DASHBOARD
  mostrarProyectoDashboard(): void {
    this.mostrarDashboard = !this.mostrarDashboard;
  }

  // COBRO
  mostrarProyectoCobro(): void {
    this.mostrarCobro = !this.mostrarCobro;
  }

  // COMANDAS
  mostrarProyectoComandas(): void {
    this.mostrarComandas = !this.mostrarComandas;
  }

}
