import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'fechaFormato',
  standalone: true
})
export class FechaFormatoPipe implements PipeTransform {

  transform(value: Date): string {
    if (!value) return '';

    const fecha = new Date(value);
    const opciones: Intl.DateTimeFormatOptions = {
      day:    '2-digit',
      month:  '2-digit',
      year:   'numeric',
      hour:   '2-digit',
      minute: '2-digit'
    };

    return fecha.toLocaleDateString('es-CL', opciones);
  }
}

