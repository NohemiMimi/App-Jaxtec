import { Component, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton,
  IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonList, IonItem,
  IonLabel, IonInput, IonButton, IonModal, AlertController, AnimationController
} from '@ionic/angular/standalone';
import { DatosService } from '../services/datos.service'; // Ajusta la ruta si es necesario

@Component({
  selector: 'app-pago',
  templateUrl: './pago.page.html',
  styleUrls: ['./pago.page.scss'],
  standalone: true,
  imports: [
    IonModal, CommonModule, FormsModule,
    IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton,
    IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent,
    IonList, IonItem, IonLabel, IonInput, IonButton
  ]
})
export class PagoPage {
  @ViewChild(IonContent) contenido!: IonContent;

  productos: any[] = [];
  total: number = 0;

  mostrarModalDireccion = false;
  mostrarModalTarjeta = false;

  direcciones: string[] = [];
  tarjetas: any[] = [];

  direccionSeleccionada: string = '';
  tarjetaSeleccionada: any = null;

  nuevaDireccion: string = '';
  nuevaTarjeta = { nombre: '', numero: '', fecha: '', cvv: '' };

  correoUsuario: string = '';

  constructor(
    private router: Router,
    private alertController: AlertController,
    private animationCtrl: AnimationController,
    private datosService: DatosService
  ) {
    // Obtener productos del estado de navegación
    const nav = this.router.getCurrentNavigation();
    const state = nav?.extras.state as { productos: any[] };

    if (state?.productos) {
      this.productos = state.productos;
      this.total = this.productos.reduce((acc, prod) => acc + prod.precio, 0);
    }

    // Leer correo de localStorage o ajusta según tu lógica
    const correo = localStorage.getItem('correoUsuario');
    if (correo) {
      this.correoUsuario = correo;
      this.cargarDirecciones();
      this.cargarTarjetas();
    }
  }

  ionViewDidEnter() {
    this.reproducirAnimacion();
  }

  async reproducirAnimacion() {
    const el = await this.contenido.getScrollElement();
    const animation = this.animationCtrl.create()
      .addElement(el)
      .duration(700)
      .easing('ease-in-out')
      .fromTo('opacity', '0', '1')
      .fromTo('transform', 'scale(0.95)', 'scale(1)');
    animation.play();
  }

  // Cargar direcciones desde backend
  cargarDirecciones() {
    this.datosService.obtenerDirecciones(this.correoUsuario).subscribe({
      next: (data) => {
        this.direcciones = Array.isArray(data) ? data : [];
        if (this.direcciones.length > 0 && !this.direccionSeleccionada) {
          this.direccionSeleccionada = this.direcciones[0];
        }
      },
      error: (err) => {
        console.error('Error al cargar direcciones', err);
      }
    });
  }

  // Cargar tarjetas desde backend
  cargarTarjetas() {
    this.datosService.obtenerTarjetas(this.correoUsuario).subscribe({
      next: (data) => {
        this.tarjetas = Array.isArray(data) ? data : [];
        if (this.tarjetas.length > 0 && !this.tarjetaSeleccionada) {
          this.tarjetaSeleccionada = this.tarjetas[0];
        }
      },
      error: (err) => {
        console.error('Error al cargar tarjetas', err);
      }
    });
  }

  abrirModalDireccion() {
    this.mostrarModalDireccion = true;
  }

  cerrarModalDireccion() {
    this.mostrarModalDireccion = false;
    this.nuevaDireccion = '';
  }

  agregarDireccion() {
    const dir = this.nuevaDireccion.trim();
    if (!dir) return;

    this.datosService.guardarDireccion(this.correoUsuario, dir).subscribe({
      next: (res) => {
        this.direcciones.push(dir);
        this.direccionSeleccionada = dir;
        this.cerrarModalDireccion();
      },
      error: (err) => {
        console.error('Error al guardar dirección', err);
      }
    });
  }

  seleccionarDireccion(dir: string) {
    this.direccionSeleccionada = dir;
    this.cerrarModalDireccion();
  }

  eliminarDireccion(index: number) {
    const dir = this.direcciones[index];
    this.datosService.eliminarDireccion(this.correoUsuario, dir).subscribe({
      next: (res) => {
        this.direcciones.splice(index, 1);
        if (this.direccionSeleccionada === dir) this.direccionSeleccionada = '';
      },
      error: (err) => {
        console.error('Error al eliminar dirección', err);
      }
    });
  }

  abrirModalTarjeta() {
    this.mostrarModalTarjeta = true;
  }

  cerrarModalTarjeta() {
    this.mostrarModalTarjeta = false;
    this.nuevaTarjeta = { nombre: '', numero: '', fecha: '', cvv: '' };
  }

  agregarTarjeta() {
    const { nombre, numero, fecha, cvv } = this.nuevaTarjeta;
    if (!(nombre && numero && fecha && cvv)) return;

    this.datosService.guardarTarjeta(this.correoUsuario, this.nuevaTarjeta).subscribe({
      next: (res) => {
        this.tarjetas.push({ ...this.nuevaTarjeta });
        this.tarjetaSeleccionada = this.nuevaTarjeta;
        this.cerrarModalTarjeta();
      },
      error: (err) => {
        console.error('Error al guardar tarjeta', err);
      }
    });
  }

  seleccionarTarjeta(card: any) {
    this.tarjetaSeleccionada = card;
    this.cerrarModalTarjeta();
  }

  eliminarTarjeta(index: number) {
    const card = this.tarjetas[index];
    this.datosService.eliminarTarjeta(this.correoUsuario, card.numero).subscribe({
      next: (res) => {
        this.tarjetas.splice(index, 1);
        if (this.tarjetaSeleccionada === card) this.tarjetaSeleccionada = null;
      },
      error: (err) => {
        console.error('Error al eliminar tarjeta', err);
      }
    });
  }

  async confirmarPago() {
    if (!this.direccionSeleccionada || !this.tarjetaSeleccionada) {
      const alerta = await this.alertController.create({
        header: 'Faltan datos',
        message: 'Por favor selecciona una dirección y una tarjeta antes de continuar.',
        buttons: ['OK']
      });
      await alerta.present();
      return;
    }

    try {
      // Llamada para guardar pago exitoso en la base de datos
      await this.datosService.guardarPagoExitoso(this.correoUsuario, this.productos, this.total).toPromise();

      const alerta = await this.alertController.create({
        header: '¡Gracias por tu compra!',
        message: `Tu pedido ha sido procesado exitosamente. Total pagado: $${this.total}`,
        buttons: ['OK']
      });
      await alerta.present();

      await alerta.onDidDismiss();

      this.router.navigateByUrl('/tabs/tab1');

    } catch (error) {
      console.error('Error guardando pago exitoso:', error);
      const alerta = await this.alertController.create({
        header: 'Error',
        message: 'No se pudo guardar el pago. Intenta de nuevo.',
        buttons: ['OK']
      });
      await alerta.present();
    }
  }
}
