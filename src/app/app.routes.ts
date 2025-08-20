import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ReseniaComponent } from './Componentes/resenia/resenia.component';
import { MallaCurricularComponent } from './Componentes/malla-curricular/malla-curricular.component';
import { CarrerasImportanciaComponent } from './Componentes/carreras-importancia/carreras-importancia.component';
import { PoblacionFacultadComponent } from './Componentes/poblacion-facultad/poblacion-facultad.component';

export const routes: Routes = [
     {
        path: 'home', component: HomeComponent
     },
     {
        path: 'resenia', component: ReseniaComponent
     },
     {
      path: 'malla', component: MallaCurricularComponent
     },
   
     {
      path: 'carreras', component: CarrerasImportanciaComponent
     },
     {
      path: 'poblacion',component: PoblacionFacultadComponent
     }
];
