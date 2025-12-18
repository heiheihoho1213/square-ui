import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA, ElementRef } from '@angular/core';

import { TranslatePipeMock } from '../../../mock';

import { MultiSelectComponent } from '../../multi-select/multi-select.component';
import { DeselectComponent } from './deselect.component';
import { MultiSelectStoreService } from '../multi-select-store.service';

describe('DeselectComponent', () => {
  let component: DeselectComponent;
  let fixture: ComponentFixture<DeselectComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [
        TranslatePipeMock,
        DeselectComponent,
      ],
      providers: [
        {
          provide: MultiSelectStoreService,
          useValue: {
            selectedOptions: [],
          },
        },
      ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DeselectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
