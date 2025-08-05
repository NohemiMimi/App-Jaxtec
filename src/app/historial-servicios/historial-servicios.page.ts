import { Component, OnInit, AfterViewInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule, IonContent } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { AnimationController } from '@ionic/angular/standalone';
import { DatosService } from 'src/app/services/datos.service';

interface Mantenimiento {
  tipos?: string[];
  fecha?: string;
}

@Component({
  selector: 'app-mantenimiento-historial',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './historial-servicios.page.html',
  styleUrls: ['./historial-servicios.page.scss'],
})
export class HistorialServiciosPage implements OnInit, AfterViewInit {
  servicios: any[] = [];

  @ViewChild(IonContent, { static: false }) ionContent!: IonContent;

  constructor(
    private router: Router,
    private animationCtrl: AnimationController,
    private datosService: DatosService
  ) {}

  ngOnInit() {
    this.cargarHistorial();
  }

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

  cargarHistorial() {
    const correo = localStorage.getItem('correoUsuario');
    if (!correo) return;

    this.datosService.obtenerMantenimientoHistorial(correo).subscribe({
      next: (res: { mantenimientos?: Mantenimiento[] }) => {
        const mantenimientos = (res.mantenimientos || []).map((item) => ({
          titulo: 'Mantenimiento',
          descripcion: item.tipos?.join(', ') || 'Sin descripción',
          fecha: item.fecha || '',
          estado: 'Agendado'
        }));

        this.servicios = mantenimientos;
      },
      error: (err) => {
        console.error('Error al cargar mantenimientos:', err);
      }
    });
  }

  irAlPerfil() {
    this.router.navigate(['/perfil']);
  }
}
