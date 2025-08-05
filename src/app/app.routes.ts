import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: '', redirectTo:'login', pathMatch:'full'
  },

  {
    path: '',
    loadChildren: () => import('./tabs/tabs.routes').then((m) => m.routes),
  },
  {
    path: 'login',
    loadComponent: () => import('./login/login.page').then( m => m.LoginPage)
  },
  
  {
    path: 'registro',
    loadComponent: () => import('./registro/registro.page').then( m => m.RegistroPage)
  },
  {
    path: 'nosotros',
    loadComponent: () => import('./nosotros/nosotros.page').then( m => m.NosotrosPage)
  },
  {
    path: 'tienda',
    loadComponent: () => import('./tienda/tienda.page').then( m => m.TiendaPage)
  },
  {
    path: 'contactar',
    loadComponent: () => import('./contactar/contactar.page').then( m => m.ContactarPage)
  },
  {
    path: 'mantenimiento',
    loadComponent: () => import('./mantenimiento/mantenimiento.page').then( m => m.MantenimientoPage)
  },
  {
    path: 'servicio',
    loadComponent: () => import('./servicio/servicio.page').then( m => m.ServicioPage)
  },
  {
    path: 'perfil',
    loadComponent: () => import('./perfil/perfil.page').then( m => m.PerfilPage)
  },
  {
    path: 'editar-perfil',
    loadComponent: () => import('./editar-perfil/editar-perfil.page').then( m => m.EditarPerfilPage)
  },
  {
    path: 'admin',
    loadComponent: () => import('./admin/admin.page').then( m => m.AdminPage)
  },
  {
    path: 'admin-nuevos-clientes',
    loadComponent: () => import('./admin-nuevos-clientes/admin-nuevos-clientes.page').then( m => m.AdminNuevosClientesPage)
  },
  {
    path: 'admin-mantenimiento',
    loadComponent: () => import('./admin-mantenimiento/admin-mantenimiento.page').then( m => m.AdminMantenimientoPage)
  },
  {
    path: 'admin-servicio',
    loadComponent: () => import('./admin-servicio/admin-servicio.page').then( m => m.AdminServicioPage)
  },
  {
    path: 'carrito',
    loadComponent: () => import('./carrito/carrito.page').then( m => m.CarritoPage)
  },
  {
    path: 'pago',
    loadComponent: () => import('./pago/pago.page').then( m => m.PagoPage)
  },
  {
    path: 'notificaciones',
    loadComponent: () => import('./notificaciones/notificaciones.page').then( m => m.NotificacionesPage)
  },
  {
    path: 'historial-pedidos',
    loadComponent: () => import('./historial-pedidos/historial-pedidos.page').then( m => m.HistorialPedidosPage)
  },
  {
    path: 'historial-servicios',
    loadComponent: () => import('./historial-servicios/historial-servicios.page').then( m => m.HistorialServiciosPage)
  },
  {
    path: 'mensajes',
    loadComponent: () => import('./mensajes/mensajes.page').then( m => m.MensajesPage)
  },
  {
    path: 'admin-perfil',
    loadComponent: () => import('./admin-perfil/admin-perfil.page').then( m => m.AdminPerfilPage)
  },
  {
    path: 'admin-editar-perfil',
    loadComponent: () => import('./admin-editar-perfil/admin-editar-perfil.page').then( m => m.AdminEditarPerfilPage)
  },
  {
    path: 'mensajes-usuario',
    loadComponent: () => import('./mensajes-usuario/mensajes-usuario.page').then( m => m.MensajesUsuarioPage)
  },
  {
    path: 'admin-alta',
    loadComponent: () => import('./admin-alta/admin-alta.page').then( m => m.AdminAltaPage)
  },
];
