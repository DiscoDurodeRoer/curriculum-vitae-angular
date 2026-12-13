import { Pipe, PipeTransform } from '@angular/core';

/**
 * Convierte el **énfasis** de los textos de traducción en <strong>,
 * escapando antes el resto del HTML.
 */
@Pipe({
  name: 'emphasis'
})
export class EmphasisPipe implements PipeTransform {

  transform(value: string | null | undefined): string {
    if (!value) {
      return '';
    }
    return value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  }

}
