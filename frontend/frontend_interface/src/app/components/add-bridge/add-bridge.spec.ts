import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddBridge } from './add-bridge';

describe('AddBridge', () => {
  let component: AddBridge;
  let fixture: ComponentFixture<AddBridge>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddBridge]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddBridge);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
