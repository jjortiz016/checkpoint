import { Component, AfterViewInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
declare var M: any; // O jQuery según cómo lo manejes

@Component({
  selector: 'app-navbar',
  imports: [RouterLink,RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements AfterViewInit {
  ngAfterViewInit(): void {
    const elems = document.querySelectorAll('.sidenav');
    M.Sidenav.init(elems, {});
  }

  /*    ngAfterViewInit(): void {
    // Buscamos todos los elementos con la clase .sidenav
    const elems = document.querySelectorAll('.sidenav');
    // Inicializamos el sidenav con las opciones de Materialize
    if (typeof M !== 'undefined') {
      M.Sidenav.init(elems, {
        edge: 'left' // Abre desde la izquierda (puedes ajustarlo)
      });
    }
  }*/
}
