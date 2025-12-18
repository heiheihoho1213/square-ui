import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'mui-gallery-multi-select',
  templateUrl: './gallery-multi-select.component.html',
  styleUrls: ['./gallery-multi-select.component.sass'],
})
export class GalleryMultiSelectComponent implements OnInit {

  options = [
    {
      id: 1,
      name: 'item1',
      label: 'item1-label',
    },
    {
      id: 2,
      name: 'item2',
      label: 'item2-label',
    },
    {
      id: 3,
      name: 'item3',
      label: 'item3-label',
    },
    {
      id: 4,
      name: 'item4',
      label: 'item4-label',
    },
  ];

  groupOptions = [
    this.options.slice(),
    this.options.slice(),
  ];

  seletedItems = ['item4'];

  seletedGroupItems = [];

  noOptions = [];

  constructor() { }

  ngOnInit() {
  }

}
