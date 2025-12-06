import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppSpywareComponent } from './app-spyware.component';

describe('AppSpywareComponent', () => {
  let component: AppSpywareComponent;
  let fixture: ComponentFixture<AppSpywareComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AppSpywareComponent]
    });
    fixture = TestBed.createComponent(AppSpywareComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
