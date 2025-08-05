import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonContent, IonHeader, IonToolbar, IonButtons, IonBackButton,
  AnimationController
} from '@ionic/angular/standalone';
import { DatosService } from 'src/app/services/datos.service';

@Component({
  selector: 'app-admin-nuevos-clientes',
  templateUrl: './admin-mantenimiento.page.html',
  styleUrls: ['./admin-mantenimiento.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonHeader, IonToolbar, CommonModule, FormsModule, IonButtons, IonBackButton
  ]
})
export class AdminMantenimientoPage implements OnInit {
  clientes: any[] = [];

  constructor(
    private router: Router,
    private animationCtrl: AnimationController,
    private datosService: DatosService
  ) { }

  ngOnInit() {
    this.datosService.obtenerCitasMantenimiento().subscribe({
      next: (res) => {
        console.log('Citas de mantenimiento:', res);
        this.clientes = res;
      },
      error: (err) => {
        console.error('Error al obtener citas:', err);
      }
    });
  }

  marcarComoAtendido(index: number) {
    const cita = this.clientes[index];

    this.datosService.eliminarCitaMantenimiento(cita).subscribe({
      next: (res) => {
        this.clientes.splice(index, 1);  // Quitar de la vista
      },
      error: (err) => {
        console.error('Error al eliminar cita:', err);
      }
    });
  }
}
