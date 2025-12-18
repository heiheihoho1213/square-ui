
import {takeUntil, distinctUntilChanged, debounceTime} from 'rxjs/operators';
import {
  Component,
  OnInit,
  HostBinding,
  OnDestroy,
  Input,
  EventEmitter,
  Output,
} from '@angular/core';
import { Subject } from 'rxjs';

@Component({
  selector: 'mui-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.sass'],
})
export class SearchComponent implements OnInit, OnDestroy {
  @HostBinding('class.mui-search') hostClass = true;

  @Input() placeholder = 'MUI.SEARCH.PLACEHOLDER';
  @Input() keyword = '';
  @Input() prefix = 'search';
  @Output() keywordChange = new EventEmitter<string>();
  private searchSubject = new Subject<any>();
  private ngUnsubscribe = new Subject<any>();

  constructor() { }

  ngOnInit() {
    this.searchSubject.pipe(
      debounceTime(500),
      distinctUntilChanged(),
      takeUntil(this.ngUnsubscribe) )
      .subscribe(() => {
        this.keywordChange.emit(this.keyword);
      });
  }

  ngOnDestroy() {
    this.ngUnsubscribe.next();
    this.ngUnsubscribe.complete();
  }

  search() {
    this.searchSubject.next(this.keyword);
  }

}
