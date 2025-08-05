import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminEditarPerfilPage } from './admin-editar-perfil.page';

describe('AdminEditarPerfilPage', () => {
  let component: AdminEditarPerfilPage;
  let fixture: ComponentFixture<AdminEditarPerfilPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminEditarPerfilPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
