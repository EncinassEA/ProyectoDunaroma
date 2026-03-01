import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FofativasComponent } from './fofativas.component';

describe('FofativasComponent', () => {
  let component: FofativasComponent;
  let fixture: ComponentFixture<FofativasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FofativasComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FofativasComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
