import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VehicleDetection } from './vehicle-detection';

describe('VehicleDetection', () => {
  let component: VehicleDetection;
  let fixture: ComponentFixture<VehicleDetection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VehicleDetection],
    }).compileComponents();

    fixture = TestBed.createComponent(VehicleDetection);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
