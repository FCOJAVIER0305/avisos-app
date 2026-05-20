import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Camera, CameraResultType } from '@capacitor/camera';
import { Router } from '@angular/router';

import { AvisosService } from '../../services/avisos.service';

@Component({
  selector: 'app-crear-aviso',
  templateUrl: './crear-aviso.page.html',
  styleUrls: ['./crear-aviso.page.scss'],
  standalone: false
})

export class CrearAvisoPage {

  imagen: string = '';

  formulario;

  constructor(
    private fb: FormBuilder,
    private avisosService: AvisosService,
    private router: Router
  ) {

    this.formulario = this.fb.group({
      titulo: ['', [Validators.required, Validators.minLength(5)]],
      descripcion: ['', [Validators.required, Validators.minLength(20)]]
    });

  }

  async tomarFoto() {

    const image = await Camera.getPhoto({
      quality: 90,
      allowEditing: false,
      resultType: CameraResultType.DataUrl
    });

    this.imagen = image.dataUrl || '';
  }

  async guardarAviso() {

    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const nuevoAviso = {
      id: Date.now(),
      titulo: this.formulario.value.titulo!,
      descripcion: this.formulario.value.descripcion!,
      fecha: new Date().toISOString(),
      imagen: this.imagen
    };

    await this.avisosService.agregarAviso(nuevoAviso);

    this.router.navigate(['/lista-avisos']);
  }
}