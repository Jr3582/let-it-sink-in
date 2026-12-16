import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CtaBackground } from './cta-background';

describe('CtaBackground', () => {
  let component: CtaBackground;
  let fixture: ComponentFixture<CtaBackground>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CtaBackground],
    }).compileComponents();

    fixture = TestBed.createComponent(CtaBackground);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
