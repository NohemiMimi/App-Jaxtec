import { Component, AfterViewInit, OnInit, ViewChild } from '@angular/core';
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
  IonBackButton,
  IonContent as IonContentCmp,
  AnimationController
} from '@ionic/angular/standalone';
import { DatosService } from '../services/datos.service';

@Component({
  selector: 'app-mensajes',
  templateUrl: './mensajes.page.html',
  styleUrls: ['./mensajes.page.scss'],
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
    IonButtons,
    IonBackButton
  ]
})
export class MensajesPage implements OnInit, AfterViewInit {
  cliente: any;
  mensaje: string = '';
  historial: any[] = [];
  adminCorreo: string = 'admin@jaxtec.com';
  usuarioCorreo: string = '';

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
      this.router.navigateByUrl('/admin');
    }
  }

  ngOnInit() {
    this.historial = []; // Limpiar historial

    this.datosService.obtenerUsuario(this.adminCorreo).subscribe(res => {
      this.nombreAdmin = res?.nombre || 'Admin';
    });

    this.datosService.obtenerUsuario(this.usuarioCorreo).subscribe(res => {
      this.nombreUsuario = res?.nombre || 'Usuario';
    });

    
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.ionContent.getScrollElement().then((el) => {
        const animacion = this.animationCtrl.create()
          .addElement(el)
          .duration(600)
          .easing('ease-out')
          .fromTo('transform', 'translateY(40px)', 'translateY(0)')
          .fromTo('opacity', '0', '1');
        animacion.play();
      });
    }, 50);
  }
}
