import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';

import { DetalheProduto } from './detalhe-produto';

describe('DetalheProduto', () => {
  let component: DetalheProduto;
  let fixture: ComponentFixture<DetalheProduto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetalheProduto],
      providers: [provideHttpClient(), provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(DetalheProduto);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
