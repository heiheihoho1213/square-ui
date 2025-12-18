import { Input, Component, SimpleChanges, SimpleChange } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

import { TableSelectDirective } from './table-select.directive';

@Component({
  template: `
    <div [muiTableSelect]="selectable" [muiTableSelectDisabled]="disabled">
      <div class="mui-table-select-column">
        <input type="checkbox">
      </div>
    </div>
  `,
})
class TestComponent {
  selectable = true;
  disabled = false;
}

describe('TableSelectDirective', () => {
  let component: TestComponent;
  let fixture: ComponentFixture<TestComponent>;
  let selectNode: HTMLElement;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [
        TestComponent,
        TableSelectDirective,
      ],
    })
    .compileComponents();
    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    selectNode = fixture.debugElement.query(By.css('.mui-table-select-column')).nativeElement;
    fixture.detectChanges();
  }));

  it('should show selectNode', () => {
    expect(selectNode.style.display).toBe('flex');
  });

  it('should hide selectNode when TalbeSelect input is false', () => {
    component.selectable = false;
    fixture.detectChanges();
    expect(selectNode.style.display).toBe('none');
  });

  it('should disable input when muiTableSelectDisabled input is true', () => {
    const input: HTMLInputElement = fixture.debugElement.query(By.css('input')).nativeElement;
    component.disabled = true;
    fixture.detectChanges();
    expect(input.disabled).toBe(true);
  });
});
