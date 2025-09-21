import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ModalController } from '@ionic/angular';
import { Router } from '@angular/router';
import { AvisosService, Aviso } from '../services/avisos';
import { FechaFormatoPipe } from '../pipes/fecha-formato-pipe';
import { ModalConfirmacionComponent } from '../components/modal-confirmacion/modal-confirmacion.component';

@Component({
  selector: 'app-publicaciones',
  templateUrl: './publicaciones.component.html',
  styleUrls: ['./publicaciones.component.scss'],
  standalone: true,
  imports: [
    CommonModule, 
    IonicModule, 
    FechaFormatoPipe
  ]
})
export class PublicacionesComponent implements OnInit {
  avisos: Aviso[] = [];

  constructor(
    private avisosService: AvisosService,
    private router: Router,
    private modalController: ModalController
  ) {}

  ngOnInit() {
    this.cargarAvisos();
  }

  // Método que se ejecuta cada vez que se entra a la vista
  ionViewWillEnter() {
    this.cargarAvisos();
  }

  // Cargar avisos desde el servicio
  private async cargarAvisos(): Promise<void> {
    this.avisos = await this.avisosService.obtenerAvisos();
  }

  // Navegar a la pantalla de crear aviso
  navegarACrearAviso(): void {
    this.router.navigate(['/crear-avisos']);
  }

  // Mostrar modal de confirmación para eliminar
  async confirmarEliminacion(aviso: Aviso): Promise<void> {
    const modal = await this.modalController.create({
      component: ModalConfirmacionComponent,
      componentProps: {
        titulo: aviso.titulo
      }
    });

    await modal.present();

    const { data } = await modal.onDidDismiss();
    
    // Si el usuario confirmó la eliminación
    if (data === true) {
      await this.eliminarAviso(aviso.id);
    }
  }

  // Eliminar aviso
  private async eliminarAviso(id: string): Promise<void> {
    try {
      await this.avisosService.eliminarAviso(id);
      this.cargarAvisos();
    } catch (error) {
      console.error('Error al eliminar aviso:', error);
    }
  }
}
