import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';

import { MultiSelectGroupComponent } from './multi-select-group.component';
import { MultiSelectStoreService } from '../multi-select-store.service';

describe('MultiSelectGroupComponent', () => {
  let component: MultiSelectGroupComponent;
  let fixture: ComponentFixture<MultiSelectGroupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [FormsModule],
      declarations: [ MultiSelectGroupComponent ],
      providers: [
        {
          provide: MultiSelectStoreService,
          useValue: {
            isGroupSelected() {},
          },
        },
      ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MultiSelectGroupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
