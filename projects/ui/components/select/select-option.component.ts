import { Component, OnInit, HostBinding, Input, HostListener, OnDestroy, Host, TemplateRef } from '@angular/core';
import { SelectStoreService, SelectOption } from './select-store.service';
import { SelectComponent } from './select.component';

@Component({
  selector: 'mui-select-option',
  templateUrl: './select-option.component.html',
})
export class SelectOptionComponent implements OnInit, OnDestroy {
  @HostBinding('class.mui-select-option') hostClass = true;

  @HostBinding('class.active') get activeClass() {
    return this.option.selected;
  }

  @HostBinding('class.hide') get hideClass() {
    return this.option.hidden;
  }

  @HostBinding('class.hover') get hoverClass() {
    return this.option.hover;
  }

  @Input() value: any;

  @Input() label: any;

  @Input() template: TemplateRef<{$implicit: SelectOption, option: SelectOption}>;

  option: SelectOption;

  @HostListener('click', ['$event']) click(event) {
    this.store.select(this.option);
    this.selectComponent.closeOptions();
  }

  @HostListener('mouseenter') mouseEnter() {
    this.store.cancelHover();
    this.option.hover = true;
  }

  @HostListener('mouseleave') mouseLeave() {
    this.store.cancelHover();
  }

  get context() {
    const {option} = this;
    return {
      $implicit: option,
      option,
    };
  }

  constructor(
    private store: SelectStoreService,
    @Host() private selectComponent: SelectComponent,
  ) { }

  ngOnInit() {
    this.option = new SelectOption(this.value, this.label);
    this.store.addOption(this.option);
  }

  ngOnDestroy() {
    this.store.removeOption(this.option);
  }

}
