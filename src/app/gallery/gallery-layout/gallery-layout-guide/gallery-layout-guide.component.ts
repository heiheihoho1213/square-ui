import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'mui-gallery-layout-guide',
  templateUrl: './gallery-layout-guide.component.html',
  styleUrls: ['./gallery-layout-guide.component.sass'],
})
export class GalleryLayoutGuideComponent implements OnInit {
  scopes = ['seed', 'leaf', 'tree'];
  steps = ['first', 'second', 'third'];
  scope = 0;
  step = 0;

  get disableNext() {
    return this.step === 2 && this.scope === 2;
  }

  get disablePrev() {
    return this.step === 0 && this.scope === 0;
  }

  constructor() { }

  ngOnInit() {
  }

  navNext() {
    if (this.step === 2) {
      this.step = 0;
      this.scope ++;
    } else {
      this.step ++;
    }
  }

  navPrev() {
    if (this.step === 0) {
      this.scope --;
      this.step = 2;
    } else {
      this.step --;
    }
  }

}
