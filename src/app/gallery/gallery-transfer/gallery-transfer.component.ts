import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'mui-gallery-transfer',
  templateUrl: './gallery-transfer.component.html',
  styleUrls: ['./gallery-transfer.component.sass']
})
export class GalleryTransferComponent implements OnInit {

  simpleItems = ['Amy', 'Bob', 'Chris'];

  objectItems = [
    {name: 'Amy', id: 1},
    {name: 'Bob', id: 2},
    {name: 'Chris', id: 3},
    {name: 'Dave', id: 4},
    {name: 'Eric', id: 5},
    {name: 'Frank', id: 6},
    {name: 'Grace', id: 7},
    {name: 'Henry', id: 8},
    {name: 'Isabelle', id: 9},
  ];

  objectItems2 = this.objectItems.slice();

  constructor() { }

  ngOnInit() {
  }

  selectedChange(changes) {
    console.log('changes', changes);
  }

  keyFn(item) {
    return item.id;
  }
}
