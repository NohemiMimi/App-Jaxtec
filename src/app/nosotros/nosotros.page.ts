import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonButtons,
  IonMenuButton,
  IonMenu,
  IonButton,
  AnimationController
} from '@ionic/angular/standalone';
import { DatosService } from 'src/app/services/datos.service'; // Asegúrate de importar esto

@Component({
  selector: 'app-nosotros',
  templateUrl: './nosotros.page.html',
  styleUrls: ['./nosotros.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonToolbar, CommonModule, FormsModule, IonButtons, IonMenuButton, IonMenu, IonButton]
})
export class NosotrosPage {
  nombreUsuario = '';
  imagenPerfil = 'assets/img/user.png';

  constructor(
    private router: Router,
    private animationCtrl: AnimationController,
    private datosService: DatosService // 👈 Inyectamos el servicio
  ) {}

  ionViewWillEnter() {
    this.reproducirAnimacion();

    const correo = localStorage.getItem('correoUsuario');
    if (correo) {
      this.datosService.actualizarUsuario(correo);
    }

    this.datosService.usuario$.subscribe((res) => {
      if (!res) return;

      const correo = localStorage.getItem('correoUsuario');
      this.nombreUsuario =
        res.nombre?.trim() !== ''
          ? res.nombre
          : correo?.split('@')[0] ?? '';

      this.imagenPerfil =
        res.imagen?.trim() !== ''
          ? res.imagen
          : 'assets/img/user.png';
    });
  }

  reproducirAnimacion() {
    const content = document.querySelector('ion-content');
    if (content) {
      const animation = this.animationCtrl.create()
        .addElement(content)
        .duration(700)
        .easing('ease-in-out')
        .fromTo('opacity', '0', '1')
        .fromTo('transform', 'scale(0.95)', 'scale(1)');
      animation.play();
    }
  }

  irAEditarPerfil() {
    this.router.navigate(['/perfil']);
  }
}
