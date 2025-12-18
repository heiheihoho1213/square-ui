import {
  HostBinding,
  ContentChild,
  Directive,
  Input,
  Output,
  OnInit,
  HostListener,
  ElementRef,
  Renderer2,
  OnChanges,
  SimpleChanges,
  EventEmitter,
} from '@angular/core';
import { TooltipComponent } from './tooltip.component';

@Directive({
  selector: '[muiTooltip]',
})
export class TooltipDirective implements OnInit, OnChanges {
  @HostBinding('class.mui-tooltip-trigger') hostClass = true;

  @Input('muiTooltip') tooltip: TooltipComponent;

  @Input('muiTooltipDisabled') disabled: boolean;

  @Output() muiTooltipHover = new EventEmitter();
  isOverContent;
  isOverHost;

  hideTooltipTimer;

  constructor(public elementRef: ElementRef) {}

  ngOnInit() {
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes.tooltip) {
      this.tooltip.setOverlayOrigin(this);
    }
  }

  @HostListener('mouseenter') enterHost() {
    if (!this.disabled) {
      this.isOverHost = true;
      this.muiTooltipHover.emit();
      this.showTooltip();
      this.initContentListener();
    }
  }

  @HostListener('mouseleave') leaveHost() {
    if (!this.disabled) {
      this.isOverHost = false;
      this.hideTooltip();
    }
  }

  clearHideTooltipTimer() {
    if (this.hideTooltipTimer) {
      clearTimeout(this.hideTooltipTimer);
      this.hideTooltipTimer = null;
    }
  }

  showTooltip() {
    this.clearHideTooltipTimer();
    this.tooltip.show();
  }

  hideTooltip() {
    if (!this.isOverContent && !this.isOverHost) {
      this.clearHideTooltipTimer();
      this.hideTooltipTimer = setTimeout(() => {
        this.tooltip.hide();
      }, 400);
    }
  }


  initContentListener() {
    setTimeout(() => {
      const contentElement = this.tooltip.content.nativeElement;

      if (!contentElement) {
        return;
      }

      contentElement.addEventListener('mouseenter', () => {
        this.isOverContent = true;
        this.showTooltip();
      });

      contentElement.addEventListener('mouseleave', () => {
        this.isOverContent = false;
        this.hideTooltip();
      });
    }, 100);
  }
}
