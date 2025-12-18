import { TabPaneDirective } from './tab-pane.directive';
import { Component, DebugElement } from '@angular/core';
import { async, ComponentFixture, TestBed, tick, fakeAsync } from '@angular/core/testing';

import { TranslatePipeMock } from './../../mock/translate.pipe';

import { TabComponent } from './tab.component';

@Component({
  template: `
    <mui-tab [(selectedIndex)]="selectedIndex">
      <div *muiTabPane="'hello'">hello</div>
      <div *muiTabPane="'world'">world</div>
      <div *muiTabPane="'click'">click</div>
    </mui-tab>
  `,
})
class TestComponent {
  selectedIndex = 1;
}

@Component({
  template: `
    <mui-tab disableSelect>
      <div *muiTabPane="'hello'">hello</div>
      <div *muiTabPane="'world'">world</div>
      <div *muiTabPane="'click'">click</div>
    </mui-tab>
  `,
})
class TestDisableSelectComponent {
}

describe('TabComponent', () => {
  let el: HTMLElement;
  let panes: NodeListOf<Element>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [
        TabComponent,
        TranslatePipeMock,
        TestComponent,
        TestDisableSelectComponent,
        TranslatePipeMock,
        TabPaneDirective,
      ],
    })
    .compileComponents();
  }));

  describe('basic behaviors', () => {
    let component: TabComponent;
    let fixture: ComponentFixture<TabComponent>;

    beforeEach(() => {
      fixture = TestBed.createComponent(TabComponent);
      component = fixture.componentInstance;
      el = fixture.debugElement.nativeElement;
      fixture.detectChanges();
    });

    it('should call selectPane after selectedIndex has init', fakeAsync(() => {
      fixture = TestBed.createComponent(TabComponent);
      component = fixture.componentInstance;
      spyOn(component, 'selectPane');
      fixture.detectChanges();
      tick();
      expect(component.selectedIndex).toBe(0);
      expect(component.selectPane).toHaveBeenCalled();
    }));

    it('should add default class mui-tab to host element', () => {
      fixture.detectChanges();
      expect(el.classList).toContain('mui-tab');
    });

    it('should add mui-tab-line to host element when type is line', () => {
      component.type = 'line';
      fixture.detectChanges();
      expect(el.classList).toContain('mui-tab-line');
    });

    it('should call selectPane and selectedIndexChange when call changeSelectedIndex', () => {
      let selectIndex;
      spyOn(component, 'selectPane');
      component.selectedIndexChange.subscribe((index: number) => selectIndex = index);
      component.changeSelectedIndex(10);
      fixture.detectChanges();
      expect(component.selectPane).toHaveBeenCalledWith(10);
      expect(selectIndex).toBe(10);
    });
  });

  describe('bindSelectedIndex', () => {
    let component: TestComponent;
    let fixture: ComponentFixture<TestComponent>;

    beforeEach(() => {
      fixture = TestBed.createComponent(TestComponent);
      component = fixture.componentInstance;
      el = fixture.debugElement.nativeElement;
      fixture.detectChanges();
      panes = el.querySelectorAll('.mui-tab-item');
    });

    it('should show the index(1) of panes after init', () => {
      expect(panes[1].classList).toContain('active');
    });

    it('should show the given index of panes when index has been changed', () => {
      component.selectedIndex = 0;
      fixture.detectChanges();
      expect(panes[1].classList).not.toContain('active');
      expect(panes[0].classList).toContain('active');
    });

    it('should be empty when given index is invalid', () => {
      component.selectedIndex = 5;
      fixture.detectChanges();
      Array.from(panes).forEach((pane) => {
        expect(pane.classList).not.toContain('active');
      });
    });

    it('should show the pane when click', () => {
      const event = new Event('click');
      panes[2].dispatchEvent(event);
      fixture.detectChanges();
      expect(panes[2].classList).toContain('active');
      expect(panes[1].classList).not.toContain('active');
    });

  });

  describe('disableSelect', () => {
    let component: TestDisableSelectComponent;
    let fixture: ComponentFixture<TestDisableSelectComponent>;

    beforeEach(() => {
      fixture = TestBed.createComponent(TestDisableSelectComponent);
      component = fixture.componentInstance;
      el = fixture.debugElement.nativeElement;
      fixture.detectChanges();
      panes = el.querySelectorAll('.mui-tab-item');
    });

    it('should cancel click event when add attribute disableSelect to mui-tab', () => {
      const event = new Event('click');
      panes[2].dispatchEvent(event);
      fixture.detectChanges();
      expect(panes[0].classList).toContain('active');
      expect(panes[2].classList).not.toContain('active');
    });
  });
});
