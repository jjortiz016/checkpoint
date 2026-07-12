import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "../../components/navbar/navbar";

import { Footer } from "../../components/footer/footer";


@Component({
  selector: 'app-principal-layout',
  imports: [RouterOutlet, Navbar, Footer],
  templateUrl: './principal-layout.html',
  styleUrl: './principal-layout.css',

  
})
export class PrincipalLayout {}
