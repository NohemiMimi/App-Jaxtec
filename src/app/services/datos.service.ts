import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { io, Socket } from 'socket.io-client';

@Injectable({
  providedIn: 'root'
})
export class DatosService {
  private apiUrl = 'https://api-jaxtec.onrender.com';
  private socket: Socket;

  private carrito: any[] = [];

  // ✅ Subject para emitir datos del usuario
  private usuarioSubject = new BehaviorSubject<any>(null);
  public usuario$ = this.usuarioSubject.asObservable();

  constructor(private http: HttpClient) {
    this.socket = io(this.apiUrl);  // Conexión WebSocket
  }

  obtenerProductos(): Observable<any> {
    return this.http.get(`${this.apiUrl}/productos`);
  }

  enviarPedido(pedido: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/crear_pedido`, pedido);
  }

  agregarAlCarrito(producto: any) {
    this.carrito.push(producto);
  }

  obtenerCarrito(): any[] {
    return this.carrito;
  }

  limpiarCarrito() {
    this.carrito = [];
  }

  iniciarSesion(usuario: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, usuario);
  }

  registrarUsuario(usuario: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/registro`, usuario);
  }

  enviarContacto(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/contactar`, data);
  }

  obtenerUsuario(correo: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/usuario?correo=${correo}`);
  }

  // ✅ Llamar esto para refrescar el usuario en otros componentes
  actualizarUsuario(correo: string) {
    this.obtenerUsuario(correo).subscribe((res) => {
      this.usuarioSubject.next(res);
    });
  }

  limpiarUsuario() {
    this.usuarioSubject.next(null);
  }

  enviarServicioCorrectivo(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/guardar-servicio-correctivo`, data);
  }

  guardarProductos(productos: any[]): Observable<any> {
    return this.http.post(`${this.apiUrl}/agregar_productos`, { productos });
  }

  agregarProductoAlCarritoDB(producto: any): Observable<any> {
    const correo = localStorage.getItem('correoUsuario');
    return this.http.post(`${this.apiUrl}/agregar_carrito`, {
      correo,
      producto
    });
  }

  obtenerCarritoDB(): Observable<any[]> {
    const correo = localStorage.getItem('correoUsuario');
    return this.http.get<any[]>(`${this.apiUrl}/carrito?correo=${correo}`);
  }

  eliminarProductoDelCarrito(nombre: string): Observable<any> {
    const correo = localStorage.getItem('correoUsuario');
    return this.http.request('delete', `${this.apiUrl}/eliminar_carrito`, {
      body: {
        correo,
        nombre
      }
    });
  }

  enviarPago(productos: any[]): Observable<any> {
    const correo = localStorage.getItem('correoUsuario');
    return this.http.post(`${this.apiUrl}/guardar_pago`, {
      correo,
      productos
    });
  }

  // Dentro de DatosService

  obtenerDirecciones(correo: string): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/direcciones?correo=${correo}`);
  }

  guardarDireccion(correo: string, direccion: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/guardar_direccion`, { correo, direccion });
  }

  eliminarDireccion(correo: string, direccion: string): Observable<any> {
    return this.http.request('delete', `${this.apiUrl}/eliminar_direccion`, {
      body: { correo, direccion }
    });
  }

  obtenerTarjetas(correo: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/tarjetas?correo=${correo}`);
  }

  guardarTarjeta(correo: string, tarjeta: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/guardar_tarjeta`, { correo, tarjeta });
  }

  eliminarTarjeta(correo: string, numero: string): Observable<any> {
    return this.http.request('delete', `${this.apiUrl}/eliminar_tarjeta`, {
      body: { correo, numero }
    });
  }

  guardarPagoExitoso(correo: string, productos: any[], total: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/guardar_pago_exitoso`, { correo, productos, total });
  }

  obtenerInteresados(): Observable<any> {
    return this.http.get(`${this.apiUrl}/interesados`);
  }

  eliminarInteresado(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/interesados/${id}`);
  }

  obtenerServiciosCorrectivos(): Observable<any> {
    return this.http.get(`${this.apiUrl}/servicio-correctivo`);
  }

  eliminarServicioCorrectivo(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/servicio-correctivo/${id}`);
  }

  enviarMantenimiento(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/mantenimiento`, data);
  }

  eliminarProductosSeleccionados(correo: string, productos: any[]): Observable<any> {
    const nombres = productos.map(p => p.nombre);
    return this.http.delete(`${this.apiUrl}/eliminar-productos-carrito`, {
      body: {
        correo: correo,
        productos: nombres
      }
    });
  }

  obtenerCitasMantenimiento(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/mantenimientos`);
  }

  eliminarCitaMantenimiento(cita: any): Observable<any> {
    return this.http.delete(`${this.apiUrl}/mantenimiento`, {
      body: {
        correo: cita.correo,
        placa: cita.placa,
        fecha: cita.fecha,
        hora: cita.hora
      }
    });
  }

  obtenerPedidosPorCorreo(correo: string): Observable<any[]> {
    return this.http.post<any[]>(`${this.apiUrl}/pedidos_usuario`, { correo });
  }

  obtenerHistorialServicios(correo: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/historial_servicios`, {
      params: { correo }
    });
  }

  obtenerHistorialMantenimientos(correo: string) {
    return this.http.get(`${this.apiUrl}/historial_mantenimientos/${correo}`);
  }

  obtenerHistorialCorrectivos(correo: string) {
    return this.http.get(`${this.apiUrl}/historial_correctivos/${correo}`);
  }

  enviarMensaje(de: string, para: string, mensaje: string): Observable<{ mensaje: string }> {
    return this.http.post<{ mensaje: string }>(`${this.apiUrl}/enviar_mensaje`, { de, para, mensaje });
  }

  obtenerHistorial(correo1: string, correo2: string): Observable<any[]> {
    return this.http.post<any[]>(`${this.apiUrl}/historial_mensajes`, { correo1, correo2 });
  }

  // ✅ Escuchar nuevos mensajes desde backend
  onMensaje(callback: (mensaje: any) => void) {
    this.socket.on("nuevo_mensaje", callback);
  }

 obtenerMantenimientoHistorial(correo: string): Observable<any> {
  return this.http.get(`${this.apiUrl}/historial/mantenimientos/${correo}`);
}

obtenerNotificacionesCompras(correo: string): Observable<any> {
  return this.http.post<any>(`${this.apiUrl}/notificaciones/compras`, { correo });
}
}

