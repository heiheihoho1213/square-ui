import { DebugElement } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

import { ProgressComponent } from './progress.component';

describe('ProgressComponent', () => {
  let component: ProgressComponent;
  let fixture: ComponentFixture<ProgressComponent>;
  let progressBar: HTMLElement;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ProgressComponent ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ProgressComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    progressBar = fixture.debugElement.query(By.css('.mui-progress-bar')).nativeElement;
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });

  it('should has status class', () => {
    component.status = 'pending';
    fixture.detectChanges();

    expect(progressBar.classList).toContain('mui-progress-status-pending');
  });

  it('should has active status class for default', () => {
    expect(progressBar.classList).toContain('mui-progress-status-active');
  });

  it('should display progress', () => {
    component.progress = 50;
    fixture.detectChanges();

    expect(progressBar.style.width).toBe('50%');
  });

  it('should add success class when progress is equal to 100', () => {
    component.progress = 100;
    expect(component.statusClass()).toBe('mui-progress-status-success');
  });

  it('should display progress 100% when status is equal to success', () => {
    component.status = 'success';
    expect(component.progressDisplay()).toBe('100%');
  });
});
