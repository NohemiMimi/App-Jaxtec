import { Component, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonContent,
  IonButtons,
  IonMenuButton,
  IonMenu,
  IonButton,
  AnimationController,
  IonContent as IonContentComponent,
} from '@ionic/angular/standalone';
import { DatosService } from 'src/app/services/datos.service';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: true,
  imports: [
    IonHeader,
    IonToolbar,
    IonContent,
    IonButtons,
    IonMenuButton,
    IonMenu,
    IonButton,
  ],
})
export class Tab1Page {
  nombreUsuario = '';
  imagenPerfil = 'assets/img/user.png';

  @ViewChild(IonContentComponent, { static: true }) ionContent!: IonContentComponent;

  constructor(
    private router: Router,
    private animationCtrl: AnimationController,
    private datosService: DatosService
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
    this.ionContent.getScrollElement().then((el) => {
      const animation = this.animationCtrl.create()
        .addElement(el)
        .duration(700)
        .easing('ease-in-out')
        .fromTo('opacity', '0', '1')
        .fromTo('transform', 'scale(0.95)', 'scale(1)');
      animation.play();
    });
  }

  irAEditarPerfil() {
    this.router.navigate(['/perfil']);
  }
}
