import { Component, input } from '@angular/core';
import { formatTimer } from '../util';

@Component({
  imports: [],
  selector: 'app-timer',
  template: ` @let pref = prefixe();
    @let suf = suffixe();
    @if (pref) {
      <span>{{ pref }}</span>
    }
    <span class="timer">{{ this.formatTimer(timer()) }}</span>
    @if (suf) {
      <span>{{ suf }}</span>
    }`,
  styles: [':host {display: block;}'],
})
export class Timer {
  readonly timer = input.required<number>();
  readonly format = input.required<'h_m' | 'm_s'>();
  readonly prefixe = input<string>();
  readonly suffixe = input<string>();

  protected formatTimer(tempsEnMinute: number) {
    return formatTimer(tempsEnMinute, this.format());
  }
}
