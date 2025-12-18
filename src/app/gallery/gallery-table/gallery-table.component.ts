import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'mui-gallery-table',
  templateUrl: './gallery-table.component.html',
  styleUrls: ['./gallery-table.component.sass'],
})
export class GalleryTableComponent implements OnInit {
  options = [{name: 1}, {name: 2}];
  flex = [1, 1, 1, 3, 1];
  tableData = [
    {id: 1, name: 'cat', type: 'limb', desc: 'miao', selected: true},
    {id: 2, name: 'dog', type: 'limb', desc: 'wuf', selected: true},
    {id: 3, name: 'fish', type: 'no-limb', desc: 'blue', selected: true},
  ];

  filter = {
    types: ['limb', 'no-limb', 'ssssssssssssssllllllllllllllllll'],
  };
  constructor() { }

  ngOnInit() {
  }

  onTableSelectChange(selects) {
    console.log('selects', selects);
  }

  onPlay(record) {
    console.log('play ', JSON.stringify(record));
  }
}
