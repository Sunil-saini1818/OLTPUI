import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubscribeJournalComponent } from './subscribe-journal.component';

describe('SubscribeJournalComponent', () => {
  let component: SubscribeJournalComponent;
  let fixture: ComponentFixture<SubscribeJournalComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SubscribeJournalComponent]
    });
    fixture = TestBed.createComponent(SubscribeJournalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
