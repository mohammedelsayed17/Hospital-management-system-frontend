import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatianComponent } from './patian.component';

describe('PatianComponent', () => {
  let component: PatianComponent;
  let fixture: ComponentFixture<PatianComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PatianComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PatianComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
