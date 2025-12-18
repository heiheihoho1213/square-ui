import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'mui-gallery-tab-step',
  templateUrl: './gallery-tab-step.component.html',
  styleUrls: ['./gallery-tab-step.component.sass'],
})
export class GalleryTabStepComponent implements OnInit {
  tabIndex = 0;
  constructor() { }

  ngOnInit() {
  }

  prevStep() {
    this.tabIndex--;
  }

  nextStep() {
    this.tabIndex++;
  }
}
