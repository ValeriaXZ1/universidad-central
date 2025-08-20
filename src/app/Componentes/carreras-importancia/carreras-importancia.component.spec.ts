import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarrerasImportanciaComponent } from './carreras-importancia.component';

describe('CarrerasImportanciaComponent', () => {
  let component: CarrerasImportanciaComponent;
  let fixture: ComponentFixture<CarrerasImportanciaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarrerasImportanciaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CarrerasImportanciaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
