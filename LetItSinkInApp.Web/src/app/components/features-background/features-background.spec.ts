import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FeaturesBackground } from './features-background';

describe('FeaturesBackground', () => {
  let component: FeaturesBackground;
  let fixture: ComponentFixture<FeaturesBackground>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeaturesBackground],
    }).compileComponents();

    fixture = TestBed.createComponent(FeaturesBackground);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
