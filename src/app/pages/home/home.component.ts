import { Component } from '@angular/core';
import { NavBarComponent } from "../../Componentes/nav-bar/nav-bar.component";
import { CarrucelComponent } from "../../Componentes/carrucel/carrucel.component";
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [ CarrucelComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}
