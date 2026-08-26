import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatConfiguratorComponent } from './mat-configurator.component';

describe('MatConfiguratorComponent', () => {
  let component: MatConfiguratorComponent;
  let fixture: ComponentFixture<MatConfiguratorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MatConfiguratorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MatConfiguratorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
