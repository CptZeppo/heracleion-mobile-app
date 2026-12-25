import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PagePersonnage } from './page-personnage';

describe('PageInterventionMedicale', () => {
  let component: PagePersonnage;
  let fixture: ComponentFixture<PagePersonnage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PagePersonnage],
    }).compileComponents();

    fixture = TestBed.createComponent(PagePersonnage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
