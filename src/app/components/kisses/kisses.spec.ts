import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KissesComponent } from './kisses.component';

describe('KissesComponent', () => {
  let component: KissesComponent;
  let fixture: ComponentFixture<KissesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KissesComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(KissesComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
