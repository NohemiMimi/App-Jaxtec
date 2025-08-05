import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonButton,
  AnimationController
} from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { DatosService } from 'src/app/services/datos.service';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.page.html',
  styleUrls: ['./admin.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonToolbar,
    CommonModule,
    FormsModule,
    IonButton
  ]
})
export class AdminPage implements OnInit {
  nombreAdmin: string = 'Nombre';
  imagenPerfil: string = 'assets/img/user.png';

  constructor(
    private router: Router,
    private animationCtrl: AnimationController,
    private datosService: DatosService
  ) {}

  ngOnInit() {
    const correo = localStorage.getItem('correoUsuario');
    if (!correo) return;

    // Primero actualizamos los datos del usuario
    this.datosService.actualizarUsuario(correo);

    // Luego nos suscribimos para recibir los datos y usar valores por defecto si es necesario
    this.datosService.usuario$.subscribe((usuario) => {
      if (!usuario) return;

      this.nombreAdmin =
        usuario.nombre?.trim() !== ''
          ? usuario.nombre
          : correo.split('@')[0];

      this.imagenPerfil =
        usuario.imagen?.trim() !== ''
          ? usuario.imagen
          : 'assets/img/user.png';
    });
  }

  EditarPerfil() {
    this.router.navigate(['/admin-perfil']);
  }

  cerrarSesion() {
    this.router.navigate(['/login']);
  }

  irA(destino: string) {
    if (destino === 'clientes') this.router.navigate(['/admin-nuevos-clientes']);
    else if (destino === 'mantenimiento') this.router.navigate(['/admin-mantenimiento']);
    else if (destino === 'servicio') this.router.navigate(['/admin-servicio']);
    else if (destino === 'admin-alta') this.router.navigate(['/admin-alta']);
  }
}
