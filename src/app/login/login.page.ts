import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonInput,
  IonLabel,
  AlertController,
  AnimationController
} from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { DatosService } from 'src/app/services/datos.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonInput, IonLabel, IonContent, CommonModule, FormsModule],
})
export class LoginPage {
  correo: string = '';
  contrasena: string = '';

  @ViewChild(IonContent, { static: true }) ionContent!: IonContent;

  constructor(
    private router: Router,
    private datosService: DatosService,
    private animationCtrl: AnimationController,
    private alertController: AlertController
  ) {}

  ionViewWillEnter() {
    this.correo = '';
    this.contrasena = '';
    localStorage.removeItem('correoUsuario');
    localStorage.removeItem('rolUsuario'); // Limpiamos también el rol
    this.datosService.limpiarUsuario();

    requestAnimationFrame(() => {
      this.ionContent.getScrollElement().then((el) => {
        const animation = this.animationCtrl.create()
          .addElement(el)
          .duration(700)
          .easing('ease-in-out')
          .fromTo('opacity', '0', '1');
        animation.play();
      });
    });
  }

  async mostrarAlerta(titulo: string, mensaje: string) {
    const alert = await this.alertController.create({
      header: titulo,
      message: mensaje,
      buttons: ['OK']
    });
    await alert.present();
  }

  iniciarSesion() {
    const datosLogin = {
      correo: this.correo,
      contraseña: this.contrasena,
    };

    this.datosService.iniciarSesion(datosLogin).subscribe({
      next: async (res) => {
        await this.mostrarAlerta('Bienvenido', 'Inicio de sesión exitoso');

        // Guardamos en localStorage
        localStorage.setItem('correoUsuario', this.correo);
        localStorage.setItem('rolUsuario', res.rol);

        // Redirigir según el rol
        if (res.rol === 'admin') {
          this.router.navigate(['/admin']); // 👈 Asegúrate de que esta ruta exista
        } else {
          this.router.navigate(['/tabs/tab1']);
        }
      },
      error: async (err) => {
        console.error(err);
        await this.mostrarAlerta('Error', 'Correo o contraseña incorrectos');
      },
    });
  }
}
