import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { DatosService } from '../services/datos.service';

import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonButton,
  IonTitle,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonGrid,
  IonRow,
  IonCol,
  IonFab,
  IonFabButton,
  IonModal,
  IonButtons,
  IonItem,
  IonLabel,
  IonInput,
  IonBackButton
} from '@ionic/angular/standalone';

import { NgIf, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-alta',
  templateUrl: './admin-alta.page.html',
  styleUrls: ['./admin-alta.page.scss'],
  standalone: true,
  imports: [
    IonBackButton,
    IonContent,
    IonHeader,
    IonToolbar,
    IonButton,
    IonTitle,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonGrid,
    IonRow,
    IonCol,
    IonFab,
    IonFabButton,
    IonModal,
    IonButtons,
    IonItem,
    IonLabel,
    IonInput,
    FormsModule,
    NgFor
  ]
})
export class AdminAltaPage {
  productos: {
    nombre: string;
    precio: number | null;
    imagen: string;
  }[] = [];

  nuevoProducto = {
    nombre: '',
    precio: null,
    imagen: ''
  };

  modalAbierto: boolean = false;

  constructor(private router: Router, private datosService: DatosService) {}

  abrirModal() {
    this.modalAbierto = true;
    this.nuevoProducto = {
      nombre: '',
      precio: null,
      imagen: ''
    };
  }

  cerrarModal() {
    this.modalAbierto = false;
  }

  onImageSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.nuevoProducto.imagen = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  agregarProducto() {
    if (
      this.nuevoProducto.nombre.trim() !== '' &&
      this.nuevoProducto.precio !== null &&
      this.nuevoProducto.imagen !== ''
    ) {
      this.productos.push({ ...this.nuevoProducto });
      this.cerrarModal();
    }
  }

  eliminarProducto(index: number) {
    this.productos.splice(index, 1);
  }

  subirProductos() {
    if (this.productos.length === 0) return;

    this.datosService.guardarProductos(this.productos).subscribe({
      next: (res) => {
        console.log('Productos guardados:', res);
        this.productos = [];
      },
      error: (err) => {
        console.error('Error al guardar productos:', err);
      }
    });
  }

  EditarPerfil() {
    this.router.navigate(['/admin-perfil']);
  }
}
