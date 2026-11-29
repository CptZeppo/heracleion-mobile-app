import { DestroyRef, inject, Service } from '@angular/core';
import { environment } from '../../environments/environment';
import { Subject } from 'rxjs';

@Service()
export class HorlogeService {
  public readonly horloge = new Subject<void>();

  private readonly _horlogeMinute = setInterval(
    () => this.horloge.next(),
    environment.frequenceHorlogeEnSecondes * 1000,
  );

  constructor() {
    const destroyRef = inject(DestroyRef);
    destroyRef.onDestroy(() => clearInterval(this._horlogeMinute));
  }
}
