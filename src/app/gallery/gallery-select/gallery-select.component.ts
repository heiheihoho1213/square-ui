import { Component, OnInit } from '@angular/core';

const options = [
  {value: 1, label: 'apple'},
  {value: 2, label: 'banana'},
  {value: 3, label: 'peach'},
  {value: 4, label: 'pinapple'},
];

@Component({
  selector: 'mui-gallery-select',
  templateUrl: './gallery-select.component.html',
  styleUrls: ['./gallery-select.component.sass'],
})
export class GallerySelectComponent implements OnInit {

  options = Array.apply(null, {length: 5}).map(() => JSON.parse(JSON.stringify(options)));

  select = [null, 2, 2, 'abc', 'nonexist_value'];

  asyncOptions = [];

  asyncSelect = 2;

  noOptionSelect;

  constructor() { }

  ngOnInit() {
    setTimeout(() => {
      console.log('setTimeout');
      this.asyncOptions = JSON.parse(JSON.stringify(options));
    }, 1000);
  }

  selectChange(change) {
    console.log('selectChange', change);
  }

}
