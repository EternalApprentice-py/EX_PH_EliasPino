import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

export interface Aviso {
  id: string;
  titulo: string;
  descripcion: string;
  fecha: Date;
  imagen?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AvisosService {
  private avisos: Aviso[] = [];
  private readonly STORAGE_KEY = 'avisos_comunidad';
  private cargaCompleta: boolean = false;

  constructor() {
    this.cargarAvisos();
  }

  // Obtener todos los avisos
  obtenerAvisos(): Aviso[] {
    return this.avisos;
  }

  // Agregar un nuevo aviso
  async agregarAviso(aviso: Omit<Aviso, 'id' | 'fecha'>): Promise<void> {
    const nuevoAviso: Aviso = {
      id: this.generarId(),
      titulo: aviso.titulo,
      descripcion: aviso.descripcion,
      fecha: new Date(),
      imagen: aviso.imagen
    };

    this.avisos.push(nuevoAviso);
    await this.guardarAvisos();
  }

  // Eliminar un aviso
  async eliminarAviso(id: string): Promise<void> {
    this.avisos = this.avisos.filter(aviso => aviso.id !== id);
    await this.guardarAvisos();
  }

  // Cargar avisos desde el almacenamiento local
  private async cargarAvisos(): Promise<void> {
    if (this.cargaCompleta) return;
    
    try {
      const resultado = await Preferences.get({ key: this.STORAGE_KEY });
      if (resultado.value) {
        this.avisos = JSON.parse(resultado.value);
        // Convertir strings de fecha a objetos Date
        this.avisos.forEach(aviso => {
          aviso.fecha = new Date(aviso.fecha);
        });
      }
      this.cargaCompleta = true;
    } catch (error) {
      console.error('Error al cargar avisos:', error);
      this.cargaCompleta = true;
    }
  }

  // Guardar avisos en el almacenamiento local
  private async guardarAvisos(): Promise<void> {
    try {
      await Preferences.set({
        key: this.STORAGE_KEY,
        value: JSON.stringify(this.avisos)
      });
    } catch (error) {
      console.error('Error al guardar avisos:', error);
    }
  }

  // Generar ID único
  private generarId(): string {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  }
}

