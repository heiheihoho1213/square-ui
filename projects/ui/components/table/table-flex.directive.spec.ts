import { Input, Component, SimpleChanges, SimpleChange } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

import { TableFlexDirective } from './table-flex.directive';
import { TableHeadComponent } from './table-head/table-head.component';
import { TableRowComponent } from './table-row/table-row.component';
import { TableFilterComponent } from './table-filter/table-filter.component';
import { TableFlexService } from './table-flex.service';

@Component({
  template: `
    <div [muiTableFlex]="flex">
      <mui-table-head></mui-table-head>
      <mui-table-filter></mui-table-filter>
      <mui-table-row></mui-table-row>
    </div>
  `,
})
class TestComponent {
  flex = [];
}

describe('TableFlexDirective', () => {
  let component: TestComponent;
  let fixture: ComponentFixture<TestComponent>;
  let headComponent: TableHeadComponent;
  let rowComponent: TableRowComponent;
  let filterComponent: TableFilterComponent;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [FormsModule],
      declarations: [
        TestComponent,
        TableFlexDirective,
        TableHeadComponent,
        TableRowComponent,
        TableFilterComponent,
      ],
      providers: [
        {
          provide: TableFlexService,
          useValue: {
            setFlex() {},
          },
        },
      ],
    })
    .compileComponents();
    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    headComponent = fixture.debugElement.query(By.directive(TableHeadComponent)).componentInstance;
    rowComponent = fixture.debugElement.query(By.directive(TableRowComponent)).componentInstance;
    filterComponent = fixture.debugElement.query(By.directive(TableFilterComponent)).componentInstance;
    fixture.detectChanges();
    spyOn(headComponent, 'setFlex').and.callThrough();
    spyOn(rowComponent, 'setFlex').and.callThrough();
    spyOn(filterComponent, 'setFlex').and.callThrough();
  }));

  it('should execute setFlex method of TableHead, TableFilter, TableRow', () => {
    fixture.detectChanges();
    expect(headComponent.setFlex).toHaveBeenCalled();
    expect(rowComponent.setFlex).toHaveBeenCalled();
    expect(filterComponent.setFlex).toHaveBeenCalled();
  });

  it('should refuse to execute setFlex when flex input is undefined', () => {
    component.flex = undefined;
    fixture.detectChanges();
    expect(headComponent.setFlex).not.toHaveBeenCalled();
    expect(rowComponent.setFlex).not.toHaveBeenCalled();
    expect(filterComponent.setFlex).not.toHaveBeenCalled();
  });
});
