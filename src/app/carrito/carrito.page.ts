import { Component, ViewChild, AfterViewInit, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
  IonContent, IonHeader, IonToolbar, IonButtons, IonBackButton,
  IonTitle, IonList, IonItem, IonLabel, IonButton, IonCheckbox,
  AnimationController, IonContent as IonContentComponent
} from '@ionic/angular/standalone';
import { DatosService } from 'src/app/services/datos.service';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [
    CommonModule, IonContent, IonHeader, IonToolbar, IonButtons,
    IonBackButton, IonTitle, IonList, IonItem, IonLabel, IonButton, IonCheckbox
  ],
  templateUrl: './carrito.page.html',
  styleUrls: ['./carrito.page.scss'],
})
export class CarritoPage implements OnInit, AfterViewInit {
  carrito: any[] = [];
  seleccionados: Set<number> = new Set();

  @ViewChild(IonContentComponent, { static: true }) ionContent!: IonContentComponent;

  constructor(
    private router: Router,
    private datosService: DatosService,
    private animationCtrl: AnimationController
  ) { }

  ngOnInit() {
    this.datosService.obtenerCarritoDB().subscribe({
      next: (productos) => {
        this.carrito = productos;
      },
      error: (err) => {
        console.error('Error al obtener carrito:', err);
      }
    });
  }

  ngAfterViewInit() {
    this.reproducirAnimacion();
  }

  reproducirAnimacion() {
    this.ionContent.getScrollElement().then((el) => {
      const animation = this.animationCtrl.create()
        .addElement(el)
        .duration(700)
        .easing('ease-in-out')
        .fromTo('opacity', '0', '1')
        .fromTo('transform', 'scale(0.95)', 'scale(1)');
      animation.play();
    });
  }

  toggleSeleccion(index: number, checked: boolean) {
    if (checked) {
      this.seleccionados.add(index);
    } else {
      this.seleccionados.delete(index);
    }
  }

  eliminarProducto(index: number) {
    const producto = this.carrito[index];

    this.datosService.eliminarProductoDelCarrito(producto.nombre).subscribe({
      next: () => {
        this.carrito.splice(index, 1);

        const nuevosSeleccionados = new Set<number>();
        this.seleccionados.forEach(i => {
          if (i < index) nuevosSeleccionados.add(i);
          else if (i > index) nuevosSeleccionados.add(i - 1);
        });
        this.seleccionados = nuevosSeleccionados;
      },
      error: (err) => {
        console.error('Error al eliminar producto del carrito:', err);
      }
    });
  }

  obtenerTotal(): number {
    let total = 0;
    this.seleccionados.forEach(index => {
      total += this.carrito[index].precio;
    });
    return total;
  }

  obtenerCantidadSeleccionada(): number {
    return this.seleccionados.size;
  }

  finalizarCompra() {
    const productosSeleccionados = Array.from(this.seleccionados).map(i => this.carrito[i]);
    const correo = localStorage.getItem('correoUsuario'); 
    console.log(correo);

    if (!correo || productosSeleccionados.length === 0) {
      return;
    }

    this.datosService.enviarPago(productosSeleccionados).subscribe({
      next: () => {
        this.datosService.eliminarProductosSeleccionados(correo, productosSeleccionados).subscribe({
          next: () => {
            this.carrito = this.carrito.filter((_, i) => !this.seleccionados.has(i));
            this.seleccionados.clear();

            this.router.navigate(['/pago'], {
              state: { productos: productosSeleccionados }
            });
          },
          error: (err) => {
            console.error('Error al eliminar productos del carrito:', err);
          }
        });
      },
      error: (err) => {
        console.error('Error al guardar el pago:', err);
      }
    });
  }
}
