import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Sheepdog } from './sheepdog';

describe('Sheepdog', () => {
  let component: Sheepdog;
  let fixture: ComponentFixture<Sheepdog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sheepdog],
    }).compileComponents();

    fixture = TestBed.createComponent(Sheepdog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
