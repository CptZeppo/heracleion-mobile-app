import { DestroyRef, inject, Service } from '@angular/core';
import { environment } from '../../environments/environment';
import { share, Subject } from 'rxjs';

@Service()
export class HorlogeService {
  private readonly _horloge = new Subject<void>();
  public readonly horloge = this._horloge.pipe(share());

  private readonly _horlogeMinute = setInterval(
    () => this._horloge.next(),
    environment.frequenceHorlogeEnSecondes * 1000,
  );

  constructor() {
    const destroyRef = inject(DestroyRef);
    destroyRef.onDestroy(() => clearInterval(this._horlogeMinute));
  }
}
