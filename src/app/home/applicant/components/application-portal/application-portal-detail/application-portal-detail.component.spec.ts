import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApplicationPortalDetailComponent } from './application-portal-detail.component';

describe('ApplicationPortalDetailComponent', () => {
  let component: ApplicationPortalDetailComponent;
  let fixture: ComponentFixture<ApplicationPortalDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApplicationPortalDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ApplicationPortalDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
