import { NgStyle, NgSwitch, NgSwitchCase } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [NgStyle, NgSwitch, NgSwitchCase],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter {
  counter: number = 5;
  increment() {
    this.counter++;
  }
  decrement() {
    this.counter--;
  }
  getCounterStatus(): string {
    if (this.counter > 0) {
      return 'positive';
    } else if (this.counter == 0) {
      return 'neutral';
    } else {
      return 'negative';
    }
  }
}
