import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StoApprovedListViewComponent } from './sto-approved-list-view.component';

describe('StoApprovedListViewComponent', () => {
  let component: StoApprovedListViewComponent;
  let fixture: ComponentFixture<StoApprovedListViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StoApprovedListViewComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StoApprovedListViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
