import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TableFlexService } from '../table-flex.service';
import { TableFilterComponent } from './table-filter.component';

import { Input, HostBinding, Output , EventEmitter, ElementRef } from '@angular/core';

describe('TableFilterComponent', () => {
  let component: TableFilterComponent;
  let fixture: ComponentFixture<TableFilterComponent>;

  let result;
  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TableFilterComponent ],
      providers: [
        {
          provide: TableFlexService,
          useValue: {},
        },
      ],
    })
    .compileComponents();
  }));


  beforeEach(() => {
    fixture = TestBed.createComponent(TableFilterComponent);
    component = fixture.componentInstance;
    const data = [{
      nodeName: 'tw-node1207',
      cluster: 'cluster1',
      roles: ['role1', 'role2'],
    }, {
      nodeName: 'tw-node1215',
      cluster: 'cluster2',
      roles: ['role1', 'role3'],
    }];
    component.data = data;
    fixture.detectChanges();
    component.dataChange.subscribe((filteredData) => {
      result = filteredData;
    });
  });

  it('should filter by attribute prefix', () => {
    const filter = {
      nodeName: 'tw-node120',
    };
    component.filter = filter;
    component.filterData();
    expect(result[0].filtered).toEqual(false);
    expect(result[1].filtered).toEqual(true);
  });

  it('should filter by exact attribute', () => {
    const filter = {
      cluster: 'cluster1',
    };
    component.filter = filter;
    component.filterData();
    expect(result[0].filtered).toEqual(false);
    expect(result[1].filtered).toEqual(true);
  });

  it('shoud filter existence of a filterkey', () => {
    const filter = {
      roles: 'role2',
    };
    component.filter = filter;
    component.filterData();
    expect(result[0].filtered).toEqual(false);
    expect(result[1].filtered).toEqual(true);
  });
});
