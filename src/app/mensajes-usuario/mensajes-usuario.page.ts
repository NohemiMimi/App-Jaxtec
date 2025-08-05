import { Component, OnInit, AfterViewInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonButtons,
  IonContent as IonContentCmp,
  AnimationController } from '@ionic/angular/standalone';
import { DatosService } from '../services/datos.service';

@Component({
  selector: 'app-mensajes-usuario',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonLabel,
    IonInput,
    IonButton,
    IonButtons
  ],
  templateUrl: './mensajes-usuario.page.html',
  styleUrls: ['./mensajes-usuario.page.scss'],
})
export class MensajesUsuarioPage implements OnInit, AfterViewInit {
  cliente: any;
  mensaje: string = '';
  historial: any[] = [];
  usuarioCorreo: string = '';
  adminCorreo: string = 'admin@jaxtec.com';

  nombreAdmin: string = 'Admin';
  nombreUsuario: string = 'Usuario';

  @ViewChild(IonContentCmp, { static: false }) ionContent!: IonContentCmp;

  constructor(
    private router: Router,
    private animationCtrl: AnimationController,
    private datosService: DatosService
  ) {
    const nav = this.router.getCurrentNavigation();
    const state = nav?.extras.state as { cliente: any };
    if (state?.cliente) {
      this.cliente = state.cliente;
      this.usuarioCorreo = this.cliente.correo;
    } else {
      this.router.navigateByUrl('/notificaciones');
    }
  }

  ngOnInit() {
    this.historial = []; // Limpiar historial
    this.cargarHistorial();

    this.datosService.obtenerUsuario(this.adminCorreo).subscribe(res => {
      this.nombreAdmin = res?.nombre || 'Admin';
    });

    this.datosService.obtenerUsuario(this.usuarioCorreo).subscribe(res => {
      this.nombreUsuario = res?.nombre || 'Usuario';
    });

    this.datosService.onMensaje((mensaje: any) => {
      if (
        mensaje?.de && mensaje?.para && mensaje?.mensaje &&
        (
          (mensaje.de === this.adminCorreo && mensaje.para === this.usuarioCorreo) ||
          (mensaje.de === this.usuarioCorreo && mensaje.para === this.adminCorreo)
        )
      ) {
        this.historial.push(mensaje);
      }
    });
  }

  cargarHistorial() {
    this.datosService.obtenerHistorial(this.usuarioCorreo, this.adminCorreo).subscribe((res) => {
      this.historial = res;
    });
  }

  enviarMensaje() {
    const texto = this.mensaje.trim();
    if (!texto) return;

    this.datosService.enviarMensaje(this.usuarioCorreo, this.adminCorreo, texto).subscribe(() => {
      const nuevoMensaje = {
        de: this.usuarioCorreo,
        para: this.adminCorreo,
        mensaje: texto,
        timestamp: new Date().toISOString()
      };
      this.historial.push(nuevoMensaje);
      this.mensaje = '';
    });
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.ionContent.getScrollElement().then((el) => {
        const animacion = this.animationCtrl.create()
          .addElement(el)
          .duration(600)
          .easing('ease-out')
          .fromTo('transform', 'translateY(40px)', 'translateY(0px)')
          .fromTo('opacity', '0', '1');
        animacion.play();
      });
    }, 50);
  }

  Notificaciones() {
    this.router.navigate(['/notificaciones']);
  }
}


