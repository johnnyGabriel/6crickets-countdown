import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Countdown } from './countdown';
import { CountdownService } from '../../services/countdown/countdown.service';
import { of } from 'rxjs';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideZonelessChangeDetection } from '@angular/core';

describe('Countdown', () => {
  let component: Countdown;
  let fixture: ComponentFixture<Countdown>;
  let countdownService: jasmine.SpyObj<CountdownService>;
  let jasmineClock: jasmine.Clock;

  beforeEach(async () => {
    jasmineClock = jasmine.clock();
    jasmineClock.install();
    
    countdownService = jasmine.createSpyObj('CountdownService', ['get']);
    
    await TestBed.configureTestingModule({
      imports: [Countdown],
      providers: [
        { provide: CountdownService, useValue: countdownService },
        provideHttpClientTesting(),
        provideZonelessChangeDetection()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Countdown);
    component = fixture.componentInstance;
  });

  afterEach(() => {
    jasmineClock.uninstall();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should update countdown value every second', () => {
    // Arrange
    const mockResponses = [
      { secondsLeft: 100 },
      { secondsLeft: 99 },
      { secondsLeft: 98 }
    ];
    
    let currentResponseIndex = 0;
    countdownService.get.and.callFake(() => {
      return of(mockResponses[currentResponseIndex++]);
    });

    // Act & Assert initial state
    jasmineClock.tick(0);
    fixture.detectChanges();
    expect(component.countdown()).toBe(100);

    // Move forward 1 second and check second value
    jasmineClock.tick(1000);
    fixture.detectChanges();
    expect(component.countdown()).toBe(99);

    // Move forward 1 more second and check third value
    jasmineClock.tick(1000);
    fixture.detectChanges();
    expect(component.countdown()).toBe(98);
  });

  it('should render countdown value in the template', () => {
    // Arrange
    const mockResponses = [
      { secondsLeft: 7 },
      { secondsLeft: 6 }
    ];
    let currentResponseIndex = 0;
    countdownService.get.and.callFake(() => of(mockResponses[currentResponseIndex++]));

    // Act: initial render
    jasmineClock.tick(0);
    fixture.detectChanges();

    // Assert initial DOM content
    const h2 = fixture.nativeElement.querySelector('h2');
    expect(h2).toBeTruthy();
    expect(h2.textContent.trim()).toBe('Seconds left to deadline: 7');

    // Advance time and assert DOM updates
    jasmineClock.tick(1000);
    fixture.detectChanges();
    expect(h2.textContent.trim()).toBe('Seconds left to deadline: 6');
  });

});
