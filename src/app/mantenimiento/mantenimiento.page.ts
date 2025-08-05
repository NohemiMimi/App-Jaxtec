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
  IonInput,
  IonItem,
  IonLabel,
  IonDatetime,
  IonCheckbox,
  IonButton,
  AnimationController,
  AlertController
} from '@ionic/angular/standalone';

import { DatosService } from 'src/app/services/datos.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-mantenimiento',
  templateUrl: './mantenimiento.page.html',
  styleUrls: ['./mantenimiento.page.scss'],
  standalone: true,
  imports: [
    IonCheckbox,
    IonInput,
    IonContent,
    IonHeader,
    IonToolbar,
    CommonModule,
    FormsModule,
    IonButtons,
    IonMenuButton,
    IonMenu,
    IonItem,
    IonLabel,
    IonDatetime,
    IonButton
  ]
})
export class MantenimientoPage {

  nombreUsuario = '';
  imagenPerfil = 'assets/img/user.png';

  // 🟡 Variables para el formulario
  marca = '';
  modelo = '';
  placa = '';
  anio = '';
  fecha: string = '';
  hora: string = '';

  // Checkboxes
  mantenimientoGeneral = false;
  revisionBateria = false;
  revisionMotor = false;
  revisionLlantas = false;

  constructor(
    private router: Router,
    private animationCtrl: AnimationController,
    private datosService: DatosService,
    private http: HttpClient,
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

  async enviarMantenimiento() {
    const correo = localStorage.getItem('correoUsuario');

    if (!this.marca || !this.modelo || !this.placa || !this.anio || !this.fecha || !this.hora) {
      const alerta = await this.alertController.create({
        header: 'Campos incompletos',
        message: 'Por favor llena todos los campos y selecciona fecha y hora.',
        buttons: ['OK']
      });
      await alerta.present();
      return;
    }

    const tiposSeleccionados: string[] = [];
    if (this.mantenimientoGeneral) tiposSeleccionados.push('Mantenimiento general');
    if (this.revisionBateria) tiposSeleccionados.push('Revisión de batería');
    if (this.revisionMotor) tiposSeleccionados.push('Revisión del motor eléctrico');
    if (this.revisionLlantas) tiposSeleccionados.push('Revisión de llantas y frenos regenerativos');

    const datos = {
      correo,
      marca: this.marca,
      modelo: this.modelo,
      placa: this.placa,
      anio: this.anio,
      fecha: this.fecha,
      hora: this.hora,
      tipos: tiposSeleccionados
    };

    this.http.post('https://api-jaxtec.onrender.com/mantenimiento', datos).subscribe({
      next: async (res) => {
        const alert = await this.alertController.create({
          header: 'Cita agendada',
          message: 'Tu cita de mantenimiento ha sido enviada con éxito.',
          buttons: ['OK']
        });
        await alert.present();

        this.router.navigate(['/tabs/tab1']);
      },
      error: async (err) => {
        const alert = await this.alertController.create({
          header: '❌ Error',
          message: 'No se pudo enviar la cita. Intenta más tarde.',
          buttons: ['OK']
        });
        await alert.present();
        console.error(err);
      }
    });
  }
}
