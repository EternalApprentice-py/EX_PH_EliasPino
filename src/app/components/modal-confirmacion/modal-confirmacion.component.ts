import { Component, Input } from '@angular/core';
import { IonicModule, ModalController } from '@ionic/angular';

@Component({
  selector: 'app-modal-confirmacion',
  templateUrl: './modal-confirmacion.component.html',
  styleUrls: ['./modal-confirmacion.component.scss'],
  standalone: true,
  imports: [IonicModule]
})
export class ModalConfirmacionComponent {
  @Input() titulo: string = '';

  constructor(private modalController: ModalController) {}

  // Cerrar modal sin confirmar
  cerrar() {
    this.modalController.dismiss(false);
  }

  // Confirmar eliminación
  confirmar() {
    this.modalController.dismiss(true);
  }
}
