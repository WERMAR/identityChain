import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowInstitutionCertificatesComponent } from './show-institution-certificates.component';

describe('ShowCertificatesComponent', () => {
  let component: ShowInstitutionCertificatesComponent;
  let fixture: ComponentFixture<ShowInstitutionCertificatesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowInstitutionCertificatesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowInstitutionCertificatesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
