import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RejectedListViewComponent } from './rejected-list-view.component';

describe('RejectedListViewComponent', () => {
  let component: RejectedListViewComponent;
  let fixture: ComponentFixture<RejectedListViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RejectedListViewComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RejectedListViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
