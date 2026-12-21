import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PagePiratage } from './page-piratage';

describe('PagePiratage', () => {
  let component: PagePiratage;
  let fixture: ComponentFixture<PagePiratage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PagePiratage],
    }).compileComponents();

    fixture = TestBed.createComponent(PagePiratage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
