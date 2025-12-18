import {
  Component,
  OnInit,
  HostBinding,
  Input,
} from '@angular/core';

@Component({
  selector: 'mui-table-container',
  templateUrl: './table-container.component.html',
  styleUrls: ['./table-container.component.sass'],
})
export class TableContainerComponent implements OnInit {
  @HostBinding('class.mui-table') true;
  @HostBinding('style.border') borderStyle;
  @Input() set borderless(_) {
    this.borderStyle = 'none';
  }

  constructor() {
  }

  ngOnInit() {
  }
}
