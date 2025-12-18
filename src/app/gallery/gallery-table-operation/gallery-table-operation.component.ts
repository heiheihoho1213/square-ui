import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'mui-gallery-table-operation',
  templateUrl: './gallery-table-operation.component.html',
})
export class GalleryTableOperationComponent implements OnInit {
  @Input() record: any;
  @Output() onPlay: EventEmitter<any> = new EventEmitter();

  constructor() { }

  ngOnInit() {
  }

  play() {
    this.onPlay.emit(this.record);
  }
}
