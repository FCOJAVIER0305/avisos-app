import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { Aviso } from '../models/aviso.model';

@Injectable({
  providedIn: 'root'
})
export class AvisosService {

  private avisos: Aviso[] = [];

  constructor() {}

  // 🔵 CARGAR AVISOS DESDE STORAGE
  async cargarAvisos() {

    const { value } = await Preferences.get({
      key: 'avisos'
    });

    if (value) {
      this.avisos = JSON.parse(value);
    } else {
      this.avisos = [];
    }

    return this.avisos;
  }

  // 🔵 OBTENER LISTA EN MEMORIA
  obtenerAvisos() {
    return this.avisos;
  }

  // 🔵 AGREGAR AVISO
  async agregarAviso(aviso: Aviso) {

    const nuevoAviso: Aviso = {
      ...aviso,
      id: Date.now() // ID único seguro
    };

    this.avisos.push(nuevoAviso);

    await Preferences.set({
      key: 'avisos',
      value: JSON.stringify(this.avisos)
    });
  }

  // 🔵 ELIMINAR AVISO
  async eliminarAviso(id: number) {

    this.avisos = this.avisos.filter(
      aviso => aviso.id !== id
    );

    await Preferences.set({
      key: 'avisos',
      value: JSON.stringify(this.avisos)
    });
  }

  // 🔵 LIMPIAR TODO (OPCIONAL PARA PRUEBAS)
  async limpiarAvisos() {
    this.avisos = [];

    await Preferences.remove({
      key: 'avisos'
    });
  }
}