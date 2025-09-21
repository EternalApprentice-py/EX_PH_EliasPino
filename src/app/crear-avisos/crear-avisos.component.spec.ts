import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { CrearAvisosComponent } from './crear-avisos.component';

describe('CrearAvisosComponent', () => {
  let component: CrearAvisosComponent;
  let fixture: ComponentFixture<CrearAvisosComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [CrearAvisosComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CrearAvisosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
