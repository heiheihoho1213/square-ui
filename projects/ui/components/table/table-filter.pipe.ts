import { Pipe, PipeTransform } from '@angular/core';

export interface RawDatum {
  filtered?: boolean;
}

@Pipe({
  name: 'muiTableFilter',
})
export class TableFilterPipe implements PipeTransform {

  transform(data: RawDatum[], key?: string): any {
    const filterField = key || 'filtered';
    const ret = data.filter((datum) => datum[filterField] === false || datum[filterField] === undefined);
    return ret;
  }

}
