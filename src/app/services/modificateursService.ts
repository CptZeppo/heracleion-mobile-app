import { computed, inject, Service } from '@angular/core';
import { AddictionService } from './addictionService';
import { Modificateurs } from '../models/Modificateurs';
import { SoinsService } from './soinsService';
import { MortService } from './mortService';

@Service()
export class ModificateursService {
  private readonly _addictionService = inject(AddictionService);
  private readonly _soinsService = inject(SoinsService);
  private readonly _mortService = inject(MortService);

  private readonly addictions = this._addictionService.addictions;
  public readonly hasManque = computed(
    () => this.addictions().filter((addiction) => addiction.manque()).length > 0,
  );

  public readonly modificateurs = computed(() => {
    const addiction = this.addictions();
    const convalescence = this._soinsService.convalescence() > 0;
    const nbSequelles = this._soinsService.sequelles().length;
    const addictionsActives = this.addictions().filter((a) => a.active);
    const saleMort = this._mortService.saleMort();
    const malusPvAddiction = addiction
      .map((addiction) => addiction.effet().pv)
      .reduce((a, b) => a + b);
    const malusPv = malusPvAddiction + this._mortService.getMalusPvSaleMort();
    const agonie = malusPv <= -3 || addiction.filter((addiction) => addiction.effet().agonie).length > 0;
    return {
      nbAddictions: addictionsActives.length,
      nbManques: addiction.filter((a) => a.manque()).length,
      malusPv: malusPv,
      agonie: agonie,
      convalescence: convalescence,
      nbSequelles: nbSequelles,
      saleMort: saleMort,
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
