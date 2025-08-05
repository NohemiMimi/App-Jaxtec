import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminAltaPage } from './admin-alta.page';

describe('AdminAltaPage', () => {
  let component: AdminAltaPage;
  let fixture: ComponentFixture<AdminAltaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminAltaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
