import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';

import { Aviso } from '../../models/aviso.model';
import { AvisosService } from '../../services/avisos.service';

@Component({
  selector: 'app-lista-avisos',
  templateUrl: './lista-avisos.page.html',
  styleUrls: ['./lista-avisos.page.scss'],
  standalone: false
})

export class ListaAvisosPage implements OnInit {

  avisos: Aviso[] = [];

  constructor(
    private avisosService: AvisosService,
    private alertController: AlertController
  ) {}

  async ngOnInit() {

    this.avisos =
      await this.avisosService.cargarAvisos();

  }

  async eliminarAviso(id: number) {

    const alert =
      await this.alertController.create({

      header: 'Confirmar',
      message: '¿Desea eliminar el aviso?',

      buttons: [

        {
          text: 'Cancelar',
          role: 'cancel'
        },

        {
          text: 'Eliminar',

          handler: async () => {

            await this.avisosService
              .eliminarAviso(id);

            this.avisos =
              this.avisosService.obtenerAvisos();
          }
        }
      ]
    });

    await alert.present();
  }
}