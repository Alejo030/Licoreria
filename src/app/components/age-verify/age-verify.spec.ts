import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgeVerify } from './age-verify';

describe('AgeVerify', () => {
  let component: AgeVerify;
  let fixture: ComponentFixture<AgeVerify>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgeVerify]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AgeVerify);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
