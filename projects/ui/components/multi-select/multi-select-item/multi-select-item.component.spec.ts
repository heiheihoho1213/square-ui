import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA, ElementRef } from '@angular/core';

import { TranslatePipeMock } from '../../../mock';

import { MultiSelectItemComponent } from './multi-select-item.component';
import { MultiSelectStoreService } from '../multi-select-store.service';


describe('MultiSelectItemComponent', () => {
  let component: MultiSelectItemComponent;
  let fixture: ComponentFixture<MultiSelectItemComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [
        TranslatePipeMock,
        MultiSelectItemComponent,
      ],
      providers: [
        {
          provide: MultiSelectStoreService,
          useValue: {
            addOption() {},
          },
        },
        {
          provide: ElementRef,
          useValue: {},
        },
      ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MultiSelectItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
