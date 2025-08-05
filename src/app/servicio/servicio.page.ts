import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavController, AlertController } from '@ionic/angular';
import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonButtons,
  IonMenuButton,
  IonMenu,
  IonLabel,
  IonInput,
  IonItem,
  IonRadioGroup,
  IonTextarea,
  IonRadio,
  IonButton,
  AnimationController
} from '@ionic/angular/standalone';

import { DatosService } from 'src/app/services/datos.service';

@Component({
  selector: 'app-servicio',
  templateUrl: './servicio.page.html',
  styleUrls: ['./servicio.page.scss'],
  standalone: true,
  imports: [
    IonButton,
    IonRadio,
    IonTextarea,
    IonRadioGroup,
    IonLabel,
    IonContent,
    IonHeader,
    IonToolbar,
    CommonModule,
    FormsModule,
    IonButtons,
    IonMenuButton,
    IonMenu,
    IonInput,
    IonItem,
  ]
})
export class ServicioPage {

  nombreUsuario = '';
  imagenPerfil = 'assets/img/user.png';

  // ✅ Variables del formulario
  marca: string = '';
  modelo: string = '';
  placa: string = '';
  anio: string = '';
  problema: string = ''; // Este campo puede ir vacío
  puede_moverse: string = '';
  telefono: string = '';

  constructor(
    private router: Router,
    private animationCtrl: AnimationController,
    private datosService: DatosService,
    private navCtrl: NavController,
    private alertController: AlertController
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

  // ✅ Enviar formulario con alertas bonitas
  async enviarFormulario() {
    if (
      !this.marca.trim() ||
      !this.modelo.trim() ||
      !this.placa.trim() ||
      !this.anio.trim() ||
      !this.puede_moverse.trim() ||
      !this.telefono.trim()
    ) {
      const alert = await this.alertController.create({
        header: 'Campos incompletos',
        message: 'Por favor completa todos los campos obligatorios.',
        buttons: ['OK']
      });
      await alert.present();
      return;
    }

    const datos = {
      marca: this.marca,
      modelo: this.modelo,
      placa: this.placa,
      anio: this.anio,
      problema: this.problema,
      puede_moverse: this.puede_moverse,
      telefono: this.telefono
    };

    this.datosService.enviarServicioCorrectivo(datos).subscribe({
      next: async (res) => {
        if (res?.success) {
          const alert = await this.alertController.create({
            header: '¡Gracias!',
            message: res.mensaje || 'Solicitud enviada correctamente.',
            buttons: ['OK']
          });
          await alert.present();
          await alert.onDidDismiss();
          this.limpiarFormulario();
          this.navCtrl.navigateRoot('/tabs/tab1');
        } else {
          const alert = await this.alertController.create({
            header: 'Error',
            message: res.mensaje || 'No se pudo enviar la solicitud.',
            buttons: ['OK']
          });
          await alert.present();
        }
      },
      error: async (err) => {
        console.error('❌ Error al enviar:', err);
        const alert = await this.alertController.create({
          header: 'Error del servidor',
          message: 'Ocurrió un error al enviar la solicitud.',
          buttons: ['OK']
        });
        await alert.present();
      }
    });
  }

  limpiarFormulario() {
    this.marca = '';
    this.modelo = '';
    this.placa = '';
    this.anio = '';
    this.problema = '';
    this.puede_moverse = '';
    this.telefono = '';
  }
}
