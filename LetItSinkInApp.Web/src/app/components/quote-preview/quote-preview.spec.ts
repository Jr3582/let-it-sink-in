import { ComponentFixture, TestBed } from '@angular/core/testing';
import { QuotePreview } from './quote-preview';

describe('QuotePreview', () => {
  let component: QuotePreview;
  let fixture: ComponentFixture<QuotePreview>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuotePreview],
    }).compileComponents();

    fixture = TestBed.createComponent(QuotePreview);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
