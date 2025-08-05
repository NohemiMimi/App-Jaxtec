import { Component, AfterViewInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule, IonContent } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { AnimationController } from '@ionic/angular/standalone';

@Component({
  selector: 'app-notificaciones',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './notificaciones.page.html',
  styleUrls: ['./notificaciones.page.scss'],
})
export class NotificacionesPage implements AfterViewInit {
  notificaciones: any[] = [];

  @ViewChild(IonContent, { static: false }) ionContent!: IonContent;

  constructor(private router: Router, private animationCtrl: AnimationController) {}

  ngAfterViewInit() {
    this.ionContent.getScrollElement().then((el) => {
      requestAnimationFrame(() => {
        const animacionEntrada = this.animationCtrl.create()
          .addElement(el)
          .duration(700)
          .easing('cubic-bezier(0.36,0.66,0.04,1)')
          .fromTo('transform', 'translateX(100%)', 'translateX(0)')
          .fromTo('opacity', '0.5', '1');

        animacionEntrada.play();
      });
    });
  }

  ngOnInit() {
    this.cargarNotificaciones();
  }

  // Datos de ejemplo para ver las notificaciones
  cargarNotificaciones() {
    this.notificaciones = [
      {
        tipo: 'mensaje',
        titulo: 'Nuevo mensaje del administrador',
        descripcion: 'Haz clic para responder.',
        ruta: '/mensajes-usuario',
        cliente: {
          id: 1,
          nombre: 'Administrador'
        }
      },
      {
        tipo: 'compra',
        titulo: 'Compra exitosa',
        descripcion: 'Tu pedido #1 fue confirmado.',
      },
      {
        tipo: 'servicio',
        titulo: 'Servicio completado',
        descripcion: 'Tu vehículo ya fue atendido.',
      },
    ];
  }

  // Redirige al usuario según el tipo de notificación
  abrirNotificacion(noti: any) {
    if (noti.tipo === 'mensaje' && noti.cliente) {
      this.router.navigate([noti.ruta], {
        state: { cliente: noti.cliente }
      });
    } else {
      this.router.navigate([noti.ruta]);
    }
  }

  iconoPorTipo(tipo: string): string {
    switch (tipo) {
      case 'mensaje': return 'chatbubble-ellipses-outline';
      case 'compra': return 'cart-outline';
      case 'servicio': return 'car-outline';
      default: return 'notifications-outline';
    }
  }

  irAlPerfil() {
    this.router.navigate(['/perfil']);
  }
}
