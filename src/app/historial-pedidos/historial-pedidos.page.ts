import { Component, AfterViewInit, ViewChild, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule, IonContent } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { AnimationController } from '@ionic/angular/standalone';
import { DatosService } from 'src/app/services/datos.service';

@Component({
  selector: 'app-historial-pedidos',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './historial-pedidos.page.html',
  styleUrls: ['./historial-pedidos.page.scss'],
})
export class HistorialPedidosPage implements OnInit, AfterViewInit {
  pedidos: any[] = [];

  @ViewChild(IonContent, { static: false }) ionContent!: IonContent;

  constructor(
    private router: Router,
    private animationCtrl: AnimationController,
    private datosService: DatosService
  ) {}

  ngOnInit() {
    this.cargarPedidos();
  }

  ngAfterViewInit() {
    this.ionContent.getScrollElement().then((el) => {
      requestAnimationFrame(() => {
        const animacionEntrada = this.animationCtrl
          .create()
          .addElement(el)
          .duration(700)
          .easing('cubic-bezier(0.36,0.66,0.04,1)')
          .fromTo('transform', 'translateX(100%)', 'translateX(0)')
          .fromTo('opacity', '0.5', '1');

        animacionEntrada.play();
      });
    });
  }

  cargarPedidos() {
    const correo = localStorage.getItem('correoUsuario');

    if (!correo) {
      console.warn('No hay correo de usuario en localStorage');
      return;
    }

    this.datosService.obtenerPedidosPorCorreo(correo).subscribe({
      next: (res) => {
        // Agrega número consecutivo iniciando en 1
        this.pedidos = res.map((pedido, index) => ({
          ...pedido,
          numero: index + 1
        }));
      },
      error: (err) => {
        console.error('Error al obtener pedidos del usuario:', err);
      }
    });
  }

  irAlPerfil() {
    this.router.navigate(['/perfil']);
  }
}
