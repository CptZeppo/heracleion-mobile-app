import { Service, signal } from '@angular/core';
import { Network } from '@capacitor/network';

@Service()
export class NetworkService {
  private readonly httpStatusHorsLigne = [0];
  private _horsLigne = signal<boolean>(false)
  public readonly horsLigne = this._horsLigne.asReadonly();

  constructor() {
    Network.removeAllListeners();
    Network.addListener('networkStatusChange', (status) => {
      if(!status.connected) {
        this._horsLigne.set(true);
      }
    });
  }

  changeHorsLigneStatus(httpStatus: number, url: string | null) {
    if(url == null || !url.includes('api/')) {
      return;
    }
    const isHorsLigne = this.httpStatusHorsLigne.includes(httpStatus)
    console.log('changeHorsLigneStatus', httpStatus, 'isHorsLigne', isHorsLigne);
    this._horsLigne.set(isHorsLigne);
  }

}
