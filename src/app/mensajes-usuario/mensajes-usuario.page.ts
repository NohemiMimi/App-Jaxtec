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


