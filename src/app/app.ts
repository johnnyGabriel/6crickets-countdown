import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Countdown } from "./components/countdown/countdown";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Countdown],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}
