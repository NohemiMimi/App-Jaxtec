import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminMantenimientoPage } from './admin-mantenimiento.page';

describe('AdminMantenimientoPage', () => {
  let component: AdminMantenimientoPage;
  let fixture: ComponentFixture<AdminMantenimientoPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminMantenimientoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
