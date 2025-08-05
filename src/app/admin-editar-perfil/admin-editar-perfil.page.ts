import { Component, ViewChild, AfterViewInit, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonButtons,
  IonContent,
  IonInput,
  IonLabel,
  IonItem,
  IonButton,
  AnimationController,
  AlertController
} from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { DatosService } from 'src/app/services/datos.service';

@Component({
  selector: 'app-admin-editar-perfil',
  templateUrl: './admin-editar-perfil.page.html',
  styleUrls: ['./admin-editar-perfil.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonContent,
    IonInput,
    IonLabel,
    IonItem,
    IonButton
  ]
})
export class AdminEditarPerfilPage implements AfterViewInit, OnInit {
  nombre: string = '';
  imagenPerfil: string = 'assets/img/user.png';
  imagenPreview: string | ArrayBuffer | null = null;

  @ViewChild(IonContent, { static: false }) ionContent!: IonContent;

  constructor(
    private router: Router,
    private animationCtrl: AnimationController,
    private datosService: DatosService,
    private alertController: AlertController
  ) {}

  ngOnInit() {
    this.cargarDatosUsuario();
  }

  ngAfterViewInit() {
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
        this.nombre = res.nombre || '';
        this.imagenPerfil = res.imagen || 'assets/img/user.png';
        this.imagenPreview = null;
      },
      error: (err) => {
        console.error('Error al obtener datos del usuario', err);
      }
    });
  }

  async mostrarAlerta(header: string, mensaje: string) {
    const alert = await this.alertController.create({
      header,
      message: mensaje,
      buttons: ['OK']
    });
    await alert.present();
  }

  guardarCambios() {
    const correo = localStorage.getItem('correoUsuario');
    if (!correo) return;

    const datos = {
      correo: correo,
      nombre: this.nombre,
      imagen: this.imagenPreview || this.imagenPerfil
    };

    fetch('https://api-jaxtec.onrender.com/actualizar_perfil', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos)
    })
      .then(res => res.json())
      .then(async res => {
        // Guardar localmente para mantener la imagen y nombre actualizados
        localStorage.setItem('imagenUsuario', datos.imagen as string);
        localStorage.setItem('nombreUsuario', datos.nombre);

        await this.mostrarAlerta('Éxito', 'Cambios guardados exitosamente');
        this.datosService.actualizarUsuario(correo);
        this.router.navigate(['/admin']);
      })
      .catch(async err => {
        console.error(err);
        await this.mostrarAlerta('Error', 'Hubo un error al guardar los cambios');
      });
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.imagenPreview = reader.result;
      };
      reader.readAsDataURL(file);
    }
  }

  Perfil() {
    this.router.navigate(['/admin-perfil']);
  }
}
