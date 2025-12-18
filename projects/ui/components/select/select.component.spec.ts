import { Component, NO_ERRORS_SCHEMA } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { of as observableOf } from 'rxjs';

import { TranslatePipeMock, CdkConnectedOverlayDirective } from '../../mock';

import { SelectComponent } from './select.component';
import { SelectHeadComponent } from './select-head.component';
import { SelectOptionComponent } from './select-option.component';
import { SelectStoreService } from './select-store.service';

@Component({
  template: `
  <mui-select
    [(ngModel)]="model"
    placeholder="placeholder"
    ngDefaultControl
  >
    <mui-select-option
      *ngFor="let option of options"
      [value]="option.value"
      [label]="option.label"
    >
      {{option.label}}
    </mui-select-option>
  </mui-select>
  `,
})
class TestComponent {
  model;
  options = [{value: 'v', label: 'l'}];
}

describe('SelectComponent', () => {
  let component: TestComponent;
  let fixture: ComponentFixture<TestComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      schemas: [
        NO_ERRORS_SCHEMA,
      ],
      imports: [
        FormsModule,
      ],
      declarations: [
        TestComponent,
        SelectComponent,
        SelectHeadComponent,
        SelectOptionComponent,
        TranslatePipeMock,
        CdkConnectedOverlayDirective,
      ],
    })
    .overrideComponent(SelectComponent, {
      set: {
        providers: [
          {
            provide: SelectStoreService,
            useValue: {
              selectedObservable: observableOf(),
              addOption() {},
            },
          },
        ],
      },
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
