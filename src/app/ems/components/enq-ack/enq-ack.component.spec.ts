import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegisterationService } from '../../services/registeration.service';
import { EnqAckComponent } from './enq-ack.component';

describe('EnqAckComponent', () => {
  let component: EnqAckComponent;
  let fixture: ComponentFixture<EnqAckComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EnqAckComponent]
    });
    fixture = TestBed.createComponent(EnqAckComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
