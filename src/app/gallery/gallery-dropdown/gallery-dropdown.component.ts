import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'mui-gallery-dropdown',
  templateUrl: './gallery-dropdown.component.html',
  styleUrls: ['./gallery-dropdown.component.sass'],
})
export class GalleryDropdownComponent implements OnInit {
  directions = [
    'topLeft',
    'topRight',
    'bottomLeft',
    'bottomRight',
    'leftTop',
    'rightTop',
  ];

  visible = false;

  sizes = ['sm', 'md', 'lg'];

  constructor() { }

  ngOnInit() {
  }

  onDropdownVisibleChange($event) {
    this.visible = $event;
  }

  preventHidden($event) {
    $event.stopPropagation();
  }
}
