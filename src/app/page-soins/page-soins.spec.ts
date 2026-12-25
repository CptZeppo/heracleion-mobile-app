import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PageSoins } from './page-soins';

describe('PageInterventionMedicale', () => {
  let component: PageSoins;
  let fixture: ComponentFixture<PageSoins>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageSoins],
    }).compileComponents();

    fixture = TestBed.createComponent(PageSoins);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
