import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApplyForJobDialogComponent } from './apply-for-job-dialog.component';

describe('ApplyForJobDialogComponent', () => {
  let component: ApplyForJobDialogComponent;
  let fixture: ComponentFixture<ApplyForJobDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApplyForJobDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ApplyForJobDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
