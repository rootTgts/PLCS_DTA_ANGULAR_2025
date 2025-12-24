import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StoReTypePassComponent } from './sto-re-type-pass.component';

describe('StoReTypePassComponent', () => {
  let component: StoReTypePassComponent;
  let fixture: ComponentFixture<StoReTypePassComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StoReTypePassComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StoReTypePassComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
