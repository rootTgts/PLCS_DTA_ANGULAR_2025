import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RejectedDisplayComponent } from './rejected-display.component';

describe('RejectedDisplayComponent', () => {
  let component: RejectedDisplayComponent;
  let fixture: ComponentFixture<RejectedDisplayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RejectedDisplayComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RejectedDisplayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
