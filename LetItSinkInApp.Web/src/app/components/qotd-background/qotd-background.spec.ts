import { ComponentFixture, TestBed } from '@angular/core/testing';
import { QotdBackground } from './qotd-background';

describe('QotdBackground', () => {
  let component: QotdBackground;
  let fixture: ComponentFixture<QotdBackground>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QotdBackground],
    }).compileComponents();

    fixture = TestBed.createComponent(QotdBackground);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
