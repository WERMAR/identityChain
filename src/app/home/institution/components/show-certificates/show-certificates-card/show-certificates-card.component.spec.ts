import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowCertificatesCardComponent } from './show-certificates-card.component';

describe('ShowCertificatesCardComponent', () => {
  let component: ShowCertificatesCardComponent;
  let fixture: ComponentFixture<ShowCertificatesCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowCertificatesCardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowCertificatesCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
