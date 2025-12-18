import {
  Component,
  OnInit,
  HostBinding,
  ElementRef,
  Input,
  Output,
  EventEmitter,
} from '@angular/core';

import { TableFlexService } from '../table-flex.service';

@Component({
  selector: 'mui-table-row',
  templateUrl: './table-row.component.html',
  styleUrls: ['./table-row.component.sass'],
})
export class TableRowComponent implements OnInit {
  @HostBinding('class.mui-table-row') true;
  @Input() selected = false;
  @Output() selectedChange = new EventEmitter();

  constructor(
    private element: ElementRef,
    private tableFlex: TableFlexService,
  ) { }

  ngOnInit() {
  }

  setFlex(flex) {
    this.tableFlex.setFlex(this.element.nativeElement, flex);
  }

  updateSelected(selected) {
    this.selectedChange.emit(selected);
  }

}
