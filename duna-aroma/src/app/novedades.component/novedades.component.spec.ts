import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NovedadesComponent } from './novedades.component';

describe('NovedadesComponent', () => {
  let component: NovedadesComponent;
  let fixture: ComponentFixture<NovedadesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NovedadesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NovedadesComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
