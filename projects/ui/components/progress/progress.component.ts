import {
  Component,
  OnInit,
  Input,
  Output,
  EventEmitter,
  HostBinding,
} from '@angular/core';

@Component({
  selector: 'mui-progress',
  templateUrl: './progress.component.html',
  styleUrls: ['./progress.component.sass'],
})
export class ProgressComponent implements OnInit {
  @HostBinding('class.mui-progress') true;
  @Input() progress: number;
  @Input() percentage: boolean;
  @Input() status;
  @Input() height = 5;
  @Output() progressChange = new EventEmitter<number>();

  constructor() { }

  ngOnInit() {
  }

  progressDisplay() {
    let progress = this.progress;
    if (this.percentage) {
      progress = this.progress * 100;
    }
    if (progress < 5) {
      progress = 5;
    }
    if (this.status === 'success') {
      progress = 100;
    }
    return progress + '%';
  }

  statusClass() {
    let status = this.status || 'active';
    if (this.progress === 100) {
      status = 'success';
    }
    return `mui-progress-status-${status}`;
  }
}
