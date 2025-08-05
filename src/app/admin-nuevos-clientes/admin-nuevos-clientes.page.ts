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
  selector: 'app-admin-nuevos-clientes',
  templateUrl: './admin-nuevos-clientes.page.html',
  styleUrls: ['./admin-nuevos-clientes.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonBackButton
  ]
})
export class AdminNuevosClientesPage implements OnInit {
  clientes: any[] = [];

  constructor(
    private router: Router,
    private animationCtrl: AnimationController,
    private datosService: DatosService
  ) {}

  ngOnInit() {
    this.cargarClientes();
  }

  cargarClientes() {
    this.datosService.obtenerInteresados().subscribe({
      next: (res) => {
        this.clientes = res;
      },
      error: (err) => {
        console.error('Error al cargar interesados:', err);
      }
    });
  }

  marcarComoAtendido(index: number) {
    const cliente = this.clientes[index];
    const id = cliente._id;

    this.datosService.eliminarInteresado(id).subscribe({
      next: () => {
        this.clientes.splice(index, 1); // Elimina del array local
      },
      error: (err) => {
        console.error('Error al eliminar cliente:', err);
      }
    });
  }

  mandarMensaje(cliente: any) {
    this.router.navigate(['/mensajes'], {
      state: { cliente }
    });
  }
}
