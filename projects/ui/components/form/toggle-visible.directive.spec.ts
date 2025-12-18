import {
  Component,
  NO_ERRORS_SCHEMA,
  Input,
} from '@angular/core';
import {
  async,
  ComponentFixture,
  TestBed,
} from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { InputComponent } from '../form/input/input.component';
import { TranslatePipeMock } from '../../mock';

import { ToggleVisibleDirective } from './toggle-visible.directive';

@Component({
  selector: 'mui-input',
  template: '',
})
class TestInputComponent {
  @Input() type;
  suffix;
}

@Component({
  template: `
    <mui-input type="password" ngModel muiToggleVisible></mui-input>
  `,
})
class TestComponent {
}

describe('ToggleVisibleDirective', () => {
  let component: TestComponent;
  let fixture: ComponentFixture<TestComponent>;
  let input: InputComponent;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      imports: [ FormsModule ],
      declarations: [
        InputComponent,
        ToggleVisibleDirective,
        TestComponent,
        TranslatePipeMock,
      ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    input = fixture.debugElement.query(By.directive(InputComponent)).componentInstance;
    fixture.detectChanges();
  });

  it('should show eye icon', () => {
    expect(input.suffix).toBe('eye-close');
  });

  it('should toggle visible', () => {
    const icons = fixture.debugElement.queryAll(By.css('.mui-input-addon'));
    const toggle: SVGElement = icons[icons.length - 1].nativeElement;
    toggle.dispatchEvent(new Event('click'));
    fixture.detectChanges();
    expect(input.suffix).toBe('eye-open');
  });

});
