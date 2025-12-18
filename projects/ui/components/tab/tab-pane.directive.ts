import {
  Directive,
  Input,
  ViewContainerRef,
  TemplateRef,
  OnInit,
} from '@angular/core';

@Directive({
  selector: '[muiTabPane]',
})
export class TabPaneDirective implements OnInit {
  @Input() muiTabPane: string;
  visible = false;
  constructor(
    private viewContainerRef: ViewContainerRef,
    private templateRef: TemplateRef<TabPaneDirective>,
  ) { }

  ngOnInit() {
    this.hide();
  }

  hide() {
    if (this.visible) {
      this.viewContainerRef.clear();
      this.visible = false;
    }
  }

  show() {
    if (!this.visible) {
      this.viewContainerRef.createEmbeddedView(this.templateRef);
      this.visible = true;
    }
  }
}
