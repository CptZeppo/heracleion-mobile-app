import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PageInterventionMedicale } from './page-intervention-medicale';

describe('PageInterventionMedicale', () => {
  let component: PageInterventionMedicale;
  let fixture: ComponentFixture<PageInterventionMedicale>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageInterventionMedicale],
    }).compileComponents();

    fixture = TestBed.createComponent(PageInterventionMedicale);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
