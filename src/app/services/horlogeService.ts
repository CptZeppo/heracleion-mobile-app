import { Service } from '@angular/core';
import { share, throttleTime, timer } from 'rxjs';
import { environment } from '../../environments/environment';

@Service()
export class HorlogeService {
  public readonly horlogeSeconde = timer(0, environment.frequenceHorlogeSeconde).pipe(share());
  public readonly horlogeMinute = this.horlogeSeconde.pipe(throttleTime(60), share());
}
