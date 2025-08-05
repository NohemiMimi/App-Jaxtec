import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HistorialServiciosPage } from './historial-servicios.page';

describe('HistorialServiciosPage', () => {
  let component: HistorialServiciosPage;
  let fixture: ComponentFixture<HistorialServiciosPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(HistorialServiciosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
