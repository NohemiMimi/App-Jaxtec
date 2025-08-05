import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonHeader, IonToolbar, IonButtons, IonMenuButton, IonMenu,
  IonItem, IonInput, IonLabel, AlertController, NavController, IonButton, AnimationController } from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { DatosService } from 'src/app/services/datos.service';

@Component({
  selector: 'app-contactar',
  templateUrl: './contactar.page.html',
  styleUrls: ['./contactar.page.scss'],
  standalone: true,
  imports: [ 
    IonInput, IonItem, IonContent, IonHeader, IonToolbar,
    CommonModule, FormsModule, IonButtons, IonMenuButton, IonMenu, IonLabel, IonButton, IonButtons
  ]
})
export class ContactarPage implements OnInit {

  nombreUsuario = '';
  imagenPerfil = 'assets/img/user.png';

  nombre: string = '';
  telefono: string = '';
  mensaje: string = '';

  constructor(
    private alertController: AlertController,
    private navCtrl: NavController,
    private router: Router,
    private animationCtrl: AnimationController,
    private datosService: DatosService
  ) {}

  ngOnInit() {}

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

  async enviarFormulario() {
    const datos = {
      nombre: this.nombre,
      telefono: this.telefono,
      mensaje: this.mensaje
    };

    this.datosService.enviarContacto(datos).subscribe({
      next: async (res) => {
        const alert = await this.alertController.create({
          header: '¡Gracias!',
          message: 'Tu información ha sido enviada correctamente.',
          buttons: ['OK']
        });
        await alert.present();
        await alert.onDidDismiss();
        this.navCtrl.navigateRoot('/tabs/tab1');
      },
      error: async (err) => {
        const alert = await this.alertController.create({
          header: 'Error',
          message: 'Ocurrió un error al enviar tus datos.',
          buttons: ['OK']
        });
        await alert.present();
      }
    });
  }

  irAEditarPerfil() {
    this.router.navigate(['/perfil']);
  }
}
