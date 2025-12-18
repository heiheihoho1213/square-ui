import { Component, NgModule, ViewChild } from '@angular/core';
import { By } from '@angular/platform-browser';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CdkConnectedOverlayDirective } from '../../mock';

import { TooltipDirective } from './tooltip.directive';
import { TooltipComponent } from './tooltip.component';

@Component({
  template: `
    <div [muiTooltip]="tooltip">
      <mui-tooltip #tooltip>tooltip</mui-tooltip>
    </div>`,
})
class TestComponent {
}


describe('TooltipDirective', () => {
  let component: TestComponent;
  let fixture: ComponentFixture<TestComponent>;
  let host;
  let tooltip;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [
        TestComponent,
        TooltipDirective,
        TooltipComponent,
        CdkConnectedOverlayDirective,
      ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    host = fixture.debugElement.query(By.css('div')).nativeElement;
    tooltip = fixture.debugElement.query(By.directive(TooltipComponent));
    fixture.detectChanges();
  });

  it('should call show when mouseenter', () => {
    spyOn(tooltip.componentInstance, 'show');
    const event = new Event('mouseenter');
    host.dispatchEvent(event);
    expect(tooltip.componentInstance.show).toHaveBeenCalled();
  });

  it('should call hide when mouseleave', () => {
    spyOn(tooltip.componentInstance, 'hide');
    const event = new Event('mouseleave');
    host.dispatchEvent(event);
    setTimeout(() => {
      expect(tooltip.componentInstance.hide).toHaveBeenCalled();
    }, 400);
  });
});
