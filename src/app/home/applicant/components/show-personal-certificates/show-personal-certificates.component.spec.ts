import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowPersonalCertificatesComponent } from './show-personal-certificates.component';

describe('ShowPersonalCertificatesComponent', () => {
  let component: ShowPersonalCertificatesComponent;
  let fixture: ComponentFixture<ShowPersonalCertificatesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowPersonalCertificatesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowPersonalCertificatesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
