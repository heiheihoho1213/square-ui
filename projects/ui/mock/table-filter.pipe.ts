import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'muiTableFilter' })
export class TableFilterPipeMock implements PipeTransform {
  transform(value) {
    return value;
  }
}
