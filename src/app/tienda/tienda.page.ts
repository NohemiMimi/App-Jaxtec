import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DatosService } from '../services/datos.service';

import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonButtons,
  IonMenuButton,
  IonMenu,
  IonButton,
  IonFabButton,
  IonGrid,
  IonRow,
  IonCol,
  IonCardContent,
  IonCard,
  IonFab,
  IonBadge,
  AnimationController
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-tienda',
  templateUrl: './tienda.page.html',
  styleUrls: ['./tienda.page.scss'],
  standalone: true,
  imports: [
    IonFabButton,
    IonContent,
    IonHeader,
    IonToolbar,
    CommonModule,
    FormsModule,
    IonButtons,
    IonMenuButton,
    IonMenu,
    IonButton,
    IonGrid,
    IonRow,
    IonCol,
    IonCardContent,
    IonCard,
    IonFab,
    IonBadge
  ]
})
export class TiendaPage {
  nombreUsuario = '';
  imagenPerfil = 'assets/img/user.png';

  productos: any[] = [];

  constructor(
    private router: Router,
    private datosService: DatosService,
    private animationCtrl: AnimationController
  ) {}

  ionViewWillEnter() {
    this.reproducirAnimacion();

    // ✅ Obtener productos reales desde la base de datos
    this.datosService.obtenerProductos().subscribe({
      next: (res) => {
        this.productos = res;
      },
      error: (err) => {
        console.error('Error al cargar productos:', err);
      }
    });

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

  agregarAlCarrito(producto: any) {
  this.datosService.agregarProductoAlCarritoDB(producto).subscribe({
    next: () => {
      this.datosService.agregarAlCarrito(producto); // también lo guarda local si quieres mostrar badge
    },
    error: (err) => {
      console.error('Error al agregar al carrito:', err);
    }
  });
}

  verCarrito() {
    this.router.navigate(['/carrito']);
  }

  comprar(producto: any) {
    this.router.navigate(['/pago'], {
      state: {
        productos: [producto]
      }
    });
  }

  get cantidadEnCarrito() {
    return this.datosService.obtenerCarrito().length;
  }
}
