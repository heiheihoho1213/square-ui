import {Pipe, PipeTransform} from '@angular/core';

@Pipe({name: 'muiFilter'})
export class FilterPipeMock implements PipeTransform {
  transform(value) {
    return value;
  }
}
