import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowPersonalCertificatesDetailComponent } from './show-personal-certificates-detail.component';

describe('ShowPersonalCertificatesDetailComponent', () => {
  let component: ShowPersonalCertificatesDetailComponent;
  let fixture: ComponentFixture<ShowPersonalCertificatesDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowPersonalCertificatesDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowPersonalCertificatesDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
