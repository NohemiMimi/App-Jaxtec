import { Component, ViewChild, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { IonicModule, AnimationController, IonContent } from '@ionic/angular';
import { DatosService } from 'src/app/services/datos.service';

@Component({
  selector: 'app-admin-perfil',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './admin-perfil.page.html',
  styleUrls: ['./admin-perfil.page.scss'],
})
export class AdminPerfilPage implements OnInit {
  nombreAdmin: string = 'Nombre';
  imagenPerfil: string = 'assets/img/user.png';

  @ViewChild(IonContent, { static: false }) ionContent!: IonContent;

  constructor(
    private router: Router,
    private animationCtrl: AnimationController,
    private datosService: DatosService
  ) {}

  ngOnInit() {
    const correo = localStorage.getItem('correoUsuario');
    if (!correo) return;

    // Suscribirse para obtener cambios actualizados
    this.datosService.usuario$.subscribe((usuario) => {
      if (usuario) {
        // Si no hay nombre en la base de datos, usar lo que está antes del @
        if (!usuario.nombre && correo) {
          this.nombreAdmin = correo.split('@')[0];
        } else {
          this.nombreAdmin = usuario.nombre || 'Nombre';
        }

        this.imagenPerfil = usuario.imagen || 'assets/img/user.png';
      }
    });

    // Obtener datos inicialmente
    this.datosService.actualizarUsuario(correo);
  }

  ionViewDidEnter() {
    requestAnimationFrame(() => {
      this.ionContent.getScrollElement().then((el) => {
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
        this.router.navigate(['/admin-editar-perfil']);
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
        this.router.navigate(['/login']);
      });
    });
  }

  verNotificaciones() {
    this.router.navigate(['/notificaciones']);
  }

  Admin() {
    this.router.navigate(['/admin']);
  }
}
