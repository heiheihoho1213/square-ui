import {
  Component,
  OnInit,
  Input,
  Output,
  HostBinding,
  ElementRef,
  EventEmitter,
} from '@angular/core';

import { TableFlexService } from '../table-flex.service';

@Component({
  selector: 'mui-table-head',
  templateUrl: './table-head.component.html',
  styleUrls: ['./table-head.component.sass'],
})
export class TableHeadComponent implements OnInit {
  @HostBinding('class.mui-table-head') true;
  @Input() data: any[];
  @Input() selectedKey = 'selected';
  @Output() dataChange = new EventEmitter();

  get selected() {
    if (!Array.isArray(this.data)) {
      return false;
    }
    if (!this.data.length) {
      return false;
    }
    return !this.data
    .map((datum) => datum[this.selectedKey])
    .filter((selected) => selected === false || selected === undefined)
    .length;
  }

  constructor(
    private element: ElementRef,
    private tableFlex: TableFlexService,
  ) { }

  ngOnInit() {
  }

  setFlex(flex) {
    this.tableFlex.setFlex(this.element.nativeElement, flex);
  }

  updateData(selected) {
    const data = this.data.map((datum) => {
      datum.selected = selected;
      return datum;
    });
    this.dataChange.emit(data);
  }

}
