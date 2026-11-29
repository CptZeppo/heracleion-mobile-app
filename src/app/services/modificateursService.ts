import { computed, inject, Service } from '@angular/core';
import { AddictionService } from './addictionService';
import { Modificateurs } from '../models/Modificateurs';

@Service()
export class ModificateursService {
  private readonly _addictionService = inject(AddictionService);

  private readonly addictions = this._addictionService.addictions;
  public readonly hasManque = computed(
    () => this.addictions().filter((addiction) => addiction.manque()).length > 0,
  );

  public readonly modificateurs = computed(() => {
    const addiction = this.addictions();
    const addictionsActives = this.addictions().filter((a) => a.active);
    return {
      nbAddictions: addictionsActives.length,
      nbManques: addiction.filter((a) => a.manque()).length,
      malusPv: addiction.map((addiction) => addiction.effet().pv).reduce((a, b) => a + b),
      agonie: addiction.filter((addiction) => addiction.effet().agonie).length > 0,
      convalescence: false,
    } satisfies Modificateurs as Modificateurs;
  });

  protected mapToResumeAdiction() {
    const addiction = this.addictions();
    const addictionsActives = this.addictions().filter((a) => a.active);
    if (!addictionsActives.length) {
      return null;
    }
    return {
      nbAddictions: addictionsActives.length,
      nbManques: addiction.filter((a) => a.manque()).length,
      malusPv: addiction.map((addiction) => addiction.effet().pv).reduce((a, b) => a + b),
      agonie: addiction.filter((addiction) => addiction.effet().agonie).length > 0,
    };
  }
}
