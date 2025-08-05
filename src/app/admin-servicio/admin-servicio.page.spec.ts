import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminServicioPage } from './admin-servicio.page';

describe('AdminServicioPage', () => {
  let component: AdminServicioPage;
  let fixture: ComponentFixture<AdminServicioPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminServicioPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
