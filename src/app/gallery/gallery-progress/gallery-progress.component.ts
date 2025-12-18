
import {
  Component,
  OnInit,
  OnDestroy,
} from '@angular/core';
import { Subscription, interval as observableInterval } from 'rxjs';

@Component({
  selector: 'mui-gallery-progress',
  templateUrl: './gallery-progress.component.html',
  styleUrls: ['./gallery-progress.component.sass'],
})
export class GalleryProgressComponent implements OnInit, OnDestroy {
  intv: Subscription;
  activeProgress = 0;
  constructor() { }

  ngOnInit() {
    this.activateProgress();
  }

  ngOnDestroy() {
    this.intv.unsubscribe();
  }

  activateProgress() {
    this.intv = observableInterval(1000).subscribe(() => {
      this.activeProgress += 10;
      this.activeProgress %= 100;
    });
  }
}
