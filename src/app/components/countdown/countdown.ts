import { Component, inject } from '@angular/core';
import { CountdownService } from '../../services/countdown/countdown.service';
import { exhaustMap, map, timer } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-countdown',
  imports: [],
  templateUrl: './countdown.html',
  styleUrl: './countdown.scss',
})
export class Countdown {

  private countdownService = inject(CountdownService);

  private countdown$ = timer(0, 1000).pipe(
    exhaustMap(() => this.countdownService.get()),
    map(res => res.secondsLeft)
  );
  
  countdown = toSignal(this.countdown$);

}
