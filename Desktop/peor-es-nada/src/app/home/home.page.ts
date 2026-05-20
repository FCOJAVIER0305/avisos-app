import { Component, OnInit } from '@angular/core';
import { AvisosService } from '../services/avisos.service';
import { Aviso } from '../models/aviso.model';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit {

  avisos: Aviso[] = [];

  constructor(private avisosService: AvisosService) {}

  // 🔵 SE EJECUTA AL ENTRAR A LA PÁGINA
  async ngOnInit() {

    // cargar desde storage
    await this.avisosService.cargarAvisos();

    // obtener lista en memoria
    this.avisos = this.avisosService.obtenerAvisos();
  }

  // 🔵 eliminar aviso desde la vista
  async eliminarAviso(id: number) {

    await this.avisosService.eliminarAviso(id);

    // actualizar vista
    this.avisos = this.avisosService.obtenerAvisos();
  }
}