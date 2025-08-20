import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PoblacionFacultadComponent } from './poblacion-facultad.component';

describe('PoblacionFacultadComponent', () => {
  let component: PoblacionFacultadComponent;
  let fixture: ComponentFixture<PoblacionFacultadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PoblacionFacultadComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PoblacionFacultadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
