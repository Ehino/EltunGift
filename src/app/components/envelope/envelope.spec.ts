import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EnvelopeComponent } from './envelope.component';

describe('EnvelopeComponent', () => {
  let component: EnvelopeComponent;
  let fixture: ComponentFixture<EnvelopeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EnvelopeComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(EnvelopeComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
