import { Component, ViewChild, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import {
  IonicModule,
  AnimationController,
  IonContent as IonContentComponent,
} from '@ionic/angular';
import { DatosService } from 'src/app/services/datos.service';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
})
export class PerfilPage implements OnInit {
  nombreUsuario: string = 'Nombre del usuario';
  imagenPerfil: string = 'assets/img/user.png'; // Imagen por defecto

  @ViewChild(IonContentComponent, { static: false })
  ionContent!: IonContentComponent;

  constructor(
    private router: Router,
    private animationCtrl: AnimationController,
    private datosService: DatosService
  ) {}

  ngOnInit() {
    this.cargarDatosUsuario();
  }

  ionViewWillEnter() {
    this.cargarDatosUsuario(); // Refresca datos al volver a esta pantalla
  }

  ionViewDidEnter() {
    this.ionContent.getScrollElement().then((el) => {
      requestAnimationFrame(() => {
        const animation = this.animationCtrl
          .create()
          .addElement(el)
          .duration(700)
          .easing('ease-out')
          .fromTo('opacity', '0', '1')
          .fromTo('transform', 'translateY(30px)', 'translateY(0px)');
        animation.play();
      });
    });
  }

  cargarDatosUsuario() {
    const correo = localStorage.getItem('correoUsuario');
    if (!correo) return;

    this.datosService.obtenerUsuario(correo).subscribe({
      next: (res: any) => {
        console.log('Usuario cargado:', res);
        this.nombreUsuario = res.nombre && res.nombre.trim() !== '' ? res.nombre : correo.split('@')[0];
        this.imagenPerfil = res.imagen && res.imagen.trim() !== '' ? res.imagen : 'assets/img/user.png';
      },
      error: (err) => {
        console.error('Error al obtener datos del usuario', err);
      }
    });
  }

  editarPerfil() {
    this.ionContent.getScrollElement().then((el) => {
      const animation = this.animationCtrl
        .create()
        .addElement(el)
        .duration(700)
        .easing('ease-in')
        .fromTo('opacity', '1', '0')
        .fromTo('transform', 'translateY(0)', 'translateY(-20px)');

      animation.play().then(() => {
        this.router.navigate(['/editar-perfil']);
      });
    });
  }

  cerrarSesion() {
    this.ionContent.getScrollElement().then((el) => {
      const animation = this.animationCtrl
        .create()
        .addElement(el)
        .duration(300)
        .easing('ease-in')
        .fromTo('transform', 'scale(1)', 'scale(0.95)')
        .fromTo('opacity', '1', '0');

      animation.play().then(() => {
        localStorage.removeItem('correoUsuario'); // limpiar sesión
        this.router.navigate(['/login']);
      });
    });
  }

  verNotificaciones() {
    this.router.navigateByUrl('/notificaciones', { replaceUrl: false });
  }

  verPedidos() {
    this.router.navigateByUrl('/historial-pedidos', { replaceUrl: false });
  }

  verServicios() {
    this.router.navigateByUrl('/historial-servicios', { replaceUrl: false });
  }

  Menu() {
    this.router.navigate(['/tabs/tab1']);
  }
}
