import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StoRejectedListViewComponent } from './sto-rejected-list-view.component';

describe('StoRejectedListViewComponent', () => {
  let component: StoRejectedListViewComponent;
  let fixture: ComponentFixture<StoRejectedListViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StoRejectedListViewComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StoRejectedListViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
