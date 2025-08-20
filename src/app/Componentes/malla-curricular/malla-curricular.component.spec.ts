import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MallaCurricularComponent } from './malla-curricular.component';

describe('MallaCurricularComponent', () => {
  let component: MallaCurricularComponent;
  let fixture: ComponentFixture<MallaCurricularComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MallaCurricularComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MallaCurricularComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
