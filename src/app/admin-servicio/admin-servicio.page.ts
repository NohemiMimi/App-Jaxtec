import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonButtons,
  IonBackButton,
  AnimationController
} from '@ionic/angular/standalone';
import { DatosService } from 'src/app/services/datos.service';

@Component({
  selector: 'app-admin-servicio',
  templateUrl: './admin-servicio.page.html',
  styleUrls: ['./admin-servicio.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonToolbar,
    CommonModule,
    FormsModule,
    IonButtons,
    IonBackButton
  ]
})
export class AdminServicioPage implements OnInit {
  clientes: any[] = [];

  constructor(
    private router: Router,
    private animationCtrl: AnimationController,
    private datosService: DatosService
  ) {}

  ngOnInit() {
    this.cargarServicios();
  }

  cargarServicios() {
    this.datosService.obtenerServiciosCorrectivos().subscribe({
      next: (res) => {
        this.clientes = res;
      },
      error: (err) => {
        console.error('Error al cargar servicios correctivos:', err);
      }
    });
  }

  marcarComoAtendido(index: number) {
    const cliente = this.clientes[index];
    const id = cliente._id;

    this.datosService.eliminarServicioCorrectivo(id).subscribe({
      next: () => {
        this.clientes.splice(index, 1);
      },
      error: (err) => {
        console.error('Error al eliminar servicio correctivo:', err);
      }
    });
  }
}
