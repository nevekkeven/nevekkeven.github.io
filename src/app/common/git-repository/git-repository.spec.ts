import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GitRepository } from './git-repository';

describe('GitRepository', () => {
  let component: GitRepository;
  let fixture: ComponentFixture<GitRepository>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GitRepository],
    }).compileComponents();

    fixture = TestBed.createComponent(GitRepository);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
