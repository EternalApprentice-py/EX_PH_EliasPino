import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { AvisosService } from '../services/avisos';

@Component({
  selector: 'app-crear-avisos',
  templateUrl: './crear-avisos.component.html',
  styleUrls: ['./crear-avisos.component.scss'],
  standalone: true,
  imports: [
    CommonModule, 
    IonicModule, 
    ReactiveFormsModule
  ]
})
export class CrearAvisosComponent implements OnInit {
  formularioAviso: FormGroup;
  imagenCapturada: string | undefined;
  guardando: boolean = false;

  constructor(
    private formBuilder: FormBuilder,
    private avisosService: AvisosService,
    private router: Router
  ) {
    // Inicializar formulario con validaciones
    this.formularioAviso = this.formBuilder.group({
      titulo:      ['', [Validators.required, Validators.minLength(5)]],
      descripcion: ['', [Validators.required, Validators.minLength(20)]]
    });
  }

  ngOnInit() {
    // Componente inicializado
  }

  // Capturar fotografía usando el plugin de la cámara
  async capturarFoto(): Promise<void> {
    try {
      const imagen = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera
      });

      this.imagenCapturada = imagen.dataUrl;
    } catch (error) {
      console.error('Error al capturar foto:', error);
    }
  }

  // Eliminar imagen capturada
  eliminarImagen(): void {
    this.imagenCapturada = undefined;
  }

  // Crear nuevo aviso
  async crearAviso(): Promise<void> {
    if (this.formularioAviso.valid) {
      this.guardando = true;

      try {
        const datosAviso = {
          titulo: this.formularioAviso.get('titulo')?.value,
          descripcion: this.formularioAviso.get('descripcion')?.value,
          imagen: this.imagenCapturada
        };

        await this.avisosService.agregarAviso(datosAviso);
        
        // Navegar de vuelta a publicaciones
        this.router.navigate(['/publicaciones']);
        
      } catch (error) {
        console.error('Error al crear aviso:', error);
      } finally {
        this.guardando = false;
      }
    } else {
      // Marcar todos los campos como touched para mostrar errores
      this.marcarCamposComoTocados();
    }
  }

  // Cancelar creación y volver a publicaciones
  cancelar(): void {
    this.router.navigate(['/publicaciones']);
  }

  // Marcar todos los campos como touched para mostrar errores
  private marcarCamposComoTocados(): void {
    Object.keys(this.formularioAviso.controls).forEach(campo => {
      this.formularioAviso.get(campo)?.markAsTouched();
    });
  }
}

