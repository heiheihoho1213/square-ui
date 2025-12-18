import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { MockModule } from '../../mock';

import { TransferService } from './transfer.service';
import { TransferComponent } from './transfer.component';

describe('TransferComponent', () => {
  let component: TransferComponent<any>;
  let fixture: ComponentFixture<TransferComponent<any>>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      imports: [FormsModule, MockModule],
      declarations: [ TransferComponent ],
      providers: [
        {
          provide: TransferService,
          useValue: {},
        },
      ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransferComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
