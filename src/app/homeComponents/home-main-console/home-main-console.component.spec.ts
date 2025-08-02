import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeMainConsoleComponent } from './home-main-console.component';

describe('HomeMainConsoleComponent', () => {
  let component: HomeMainConsoleComponent;
  let fixture: ComponentFixture<HomeMainConsoleComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HomeMainConsoleComponent]
    });
    fixture = TestBed.createComponent(HomeMainConsoleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
