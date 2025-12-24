import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StoRejectedDisplayComponent } from './sto-rejected-display.component';

describe('StoRejectedDisplayComponent', () => {
  let component: StoRejectedDisplayComponent;
  let fixture: ComponentFixture<StoRejectedDisplayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StoRejectedDisplayComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StoRejectedDisplayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
