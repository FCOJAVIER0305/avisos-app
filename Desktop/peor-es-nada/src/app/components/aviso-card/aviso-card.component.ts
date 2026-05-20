import {
  Component,
  Input,
  Output,
  EventEmitter
} from '@angular/core';

import { Aviso } from '../../models/aviso.model';

@Component({
  selector: 'app-aviso-card',
  templateUrl: './aviso-card.component.html',
  styleUrls: ['./aviso-card.component.scss'],
  standalone: false
})

export class AvisoCardComponent {

  @Input() aviso!: Aviso;

  @Output() eliminar =
    new EventEmitter<number>();

  eliminarAviso() {

    this.eliminar.emit(this.aviso.id);
  }
}