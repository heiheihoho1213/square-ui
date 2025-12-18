import {
  Component,
  OnInit,
  Input,
  HostBinding,
  ViewChild,
  OnChanges,
  ElementRef,
  HostListener,
  SimpleChanges,
  TemplateRef,
} from '@angular/core';
import {debounce} from 'lodash-es';

import { SelectStoreService, SelectOption } from './select-store.service';
import { SelectComponent } from './select.component';

@Component({
  selector: 'mui-select-head',
  templateUrl: './select-head.component.html',
})
export class SelectHeadComponent implements OnInit, OnChanges {
  @HostBinding('class.mui-select-head') hostClass = true;

  @ViewChild('search', { static: false }) searchEl: ElementRef;

  @Input() label: string;

  @Input() placeholder;

  @Input() optionsOpen: boolean;

  @Input() searchEnabled: boolean;

  @Input() template: TemplateRef<{$implicit: SelectOption, option: SelectOption}>;

  show;

  searchVal;

  context: {$implicit: SelectOption, option: SelectOption};

  searchChange = debounce(() => {
    this.store.filter(this.searchVal);
  }, 100);

  @HostListener('click') click() {
    this.selectComponent.show();
  }

  constructor(
    private store: SelectStoreService,
    private selectComponent: SelectComponent,
  ) { }

  ngOnInit() {
    this.selectComponent.backdropClickSubject.subscribe(() => {
      this.store.selectByDefault(this.searchVal);
    });

    this.store.selectedObservable.subscribe((option) => {
      this.context = {
        $implicit: option,
        option,
      };
    });
  }

  ngOnChanges(changes: SimpleChanges) {
    if (this.searchEnabled && this.optionsOpen) {
      if (this.show !== 'search') {
        this.show = 'search';
        this.focusInput();
      }
    } else if (this.label) {
      this.show = 'label';
    } else {
      this.show = 'placeholder';
    }

    // 假如传入label变化，则过滤options。用于select组件传入ngModel值
    const {label: labelChange} = changes;
    if (this.searchEnabled && labelChange && labelChange.currentValue && this.searchVal !== labelChange.currentValue) {
      setTimeout(() => {
        this.searchVal = labelChange.currentValue;
        this.store.filter(this.searchVal);
      });
    }
  }

  focusInput() {
    setTimeout(() => {
      const input: HTMLInputElement = this.searchEl.nativeElement;
      input.focus();
      input.setSelectionRange(0, (this.label || '').length);
    });
  }

  keydown(event: KeyboardEvent) {
    const keycode = event.which || event.keyCode;
    // arrow up
    if (keycode === 38) {
      this.store.hover('up');
    // arrow down
    } else if (keycode === 40) {
      this.store.hover('down');
    // enter
    } else if (keycode === 13) {
      this.store.selectByDefault(this.searchVal);
      this.selectComponent.closeOptions();
    // tab
    } else if (keycode === 9) {
      this.store.selectByDefault(this.searchVal);
      this.selectComponent.closeOptions();
    }
  }

}
