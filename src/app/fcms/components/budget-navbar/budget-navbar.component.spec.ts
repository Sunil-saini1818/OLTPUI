import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BudgetNavbarComponent } from './budget-navbar.component';
import { RouterTestingModule } from '@angular/router/testing';
import { Router } from '@angular/router';
import { Location } from '@angular/common';

describe('BudgetNavbarComponent', () => {
  let component: BudgetNavbarComponent;
  let fixture: ComponentFixture<BudgetNavbarComponent>;
  let router: Router;
  let location: Location;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BudgetNavbarComponent],
      imports: [RouterTestingModule.withRoutes([
        { path: 'fcms/add-bank', component: DummyComponent },
        { path: 'fcms/delete-bank', component: DummyComponent },
        { path: 'fcms/update-bank', component: DummyComponent },
        { path: 'fcms/course-fee-head', component: DummyComponent },
        { path: 'fcms/hostel-fee-head', component: DummyComponent },
        { path: 'fcms/transport-fee-head', component: DummyComponent },
        { path: 'fcms/activity-fee-head', component: DummyComponent },
        { path: 'fcms/exam-fee-head', component: DummyComponent },
        { path: 'fcms/edit-activity', component: DummyComponent },
        { path: 'fcms/view-activity', component: DummyComponent },
        { path: 'fcms/fee-report', component: DummyComponent },
        { path: 'fcms/cashier-details', component: DummyComponent }
      ])]
    }).compileComponents();

    router = TestBed.inject(Router);
    location = TestBed.inject(Location);
    fixture = TestBed.createComponent(BudgetNavbarComponent);
    component = fixture.componentInstance;
    router.initialNavigation();
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should navigate to /fcms/add-bank when redirectTo is called', async () => {
    component.redirectTo('/fcms/add-bank');
    await fixture.whenStable();
    expect(location.path()).toBe('/fcms/add-bank');
  });
});

// Dummy component for routing
import { Component } from '@angular/core';
@Component({ template: '' })
class DummyComponent {}
