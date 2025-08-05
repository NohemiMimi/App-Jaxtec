import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ContactarPage } from './contactar.page';

describe('ContactarPage', () => {
  let component: ContactarPage;
  let fixture: ComponentFixture<ContactarPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ContactarPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
