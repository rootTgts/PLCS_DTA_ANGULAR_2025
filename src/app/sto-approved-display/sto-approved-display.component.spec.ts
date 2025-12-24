import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StoApprovedDisplayComponent } from './sto-approved-display.component';

describe('StoApprovedDisplayComponent', () => {
  let component: StoApprovedDisplayComponent;
  let fixture: ComponentFixture<StoApprovedDisplayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StoApprovedDisplayComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StoApprovedDisplayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
