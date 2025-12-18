import { Component, OnInit } from '@angular/core';

import { MuiModalService } from 'manager-ui';

import { GalleryTabStepComponent } from './gallery-tab-step/gallery-tab-step.component';

@Component({
  selector: 'mui-gallery-tab',
  templateUrl: './gallery-tab.component.html',
  styleUrls: ['./gallery-tab.component.sass'],
})
export class GalleryTabComponent implements OnInit {
  selectedIndex1 = 1;
  constructor(private modalService: MuiModalService) { }

  ngOnInit() {
  }

  openTabProgress() {
    this.modalService.open(GalleryTabStepComponent);
  }
}
