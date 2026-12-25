import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PageArgent } from './page-argent';

describe('PageInterventionMedicale', () => {
  let component: PageArgent;
  let fixture: ComponentFixture<PageArgent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageArgent],
    }).compileComponents();

    fixture = TestBed.createComponent(PageArgent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
