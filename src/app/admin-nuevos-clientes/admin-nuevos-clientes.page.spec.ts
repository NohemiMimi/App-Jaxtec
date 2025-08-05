import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminNuevosClientesPage } from './admin-nuevos-clientes.page';

describe('AdminNuevosClientesPage', () => {
  let component: AdminNuevosClientesPage;
  let fixture: ComponentFixture<AdminNuevosClientesPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminNuevosClientesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
