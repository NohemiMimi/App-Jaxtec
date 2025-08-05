import { Component, ViewChild, AfterViewInit } from '@angular/core';
import { Router } from '@angular/router';
import {
  AlertController,
  AnimationController,
  IonContent
} from '@ionic/angular';
import { DatosService } from 'src/app/services/datos.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.page.html',
  styleUrls: ['./registro.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule],
})
export class RegistroPage implements AfterViewInit {

  correo: string = '';
  contrasena: string = '';
  registrando: boolean = false; // Evita doble clic en botón

  @ViewChild(IonContent, { static: true }) ionContent!: IonContent;

  constructor(
    private datosService: DatosService,
    private alertController: AlertController,
    private router: Router,
    private animationCtrl: AnimationController
  ) { }

  ngAfterViewInit() {
    this.animarEntradaDesdeLaDerecha();
  }

  animarEntradaDesdeLaDerecha() {
    this.ionContent.getScrollElement().then((el) => {
      const animation = this.animationCtrl.create()
        .addElement(el)
        .duration(700)
        .easing('ease-in-out')
        .fromTo('transform', 'translateX(100%)', 'translateX(0)')
        .fromTo('opacity', '0', '1');
      animation.play();
    });
  }

  validarCorreo(correo: string): boolean {
    return /\S+@\S+\.\S+/.test(correo);
  }

  async mostrarAlerta(titulo: string, mensaje: string): Promise<void> {
    const alert = await this.alertController.create({
      header: titulo,
      message: mensaje,
      buttons: ['OK']
    });
    await alert.present();
    await alert.onDidDismiss(); // Espera a que el usuario cierre la alerta
  }

  registrar() {
    if (this.registrando) return;
    this.registrando = true;

    if (!this.correo || !this.contrasena) {
      this.mostrarAlerta('Campos obligatorios', 'Correo y contraseña son requeridos');
      this.registrando = false;
      return;
    }

    if (!this.validarCorreo(this.correo)) {
      this.mostrarAlerta('Correo no válido', 'Ingresa un correo electrónico válido');
      this.registrando = false;
      return;
    }

    const usuario = {
      correo: this.correo,
      contraseña: this.contrasena
    };

    this.datosService.registrarUsuario(usuario).subscribe({
      next: async (res) => {
        if (res.mensaje === 'El usuario ya está registrado') {
          await this.mostrarAlerta('Ya existe', 'Este correo ya fue registrado');
        } else {
          await this.mostrarAlerta('Registrado', res.mensaje || 'Usuario registrado correctamente');

          console.log('Navegando al login...');
          this.router.navigate(['/login']); // 🔁 Aquí ya debe redirigir bien
        }

        this.registrando = false;
      },
      error: async (err) => {
        console.error('Error al registrar usuario', err);
        await this.mostrarAlerta('Error', 'No se pudo registrar el usuario');
        this.registrando = false;
      }
    });
  }
}
