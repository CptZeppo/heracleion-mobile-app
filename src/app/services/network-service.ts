import { Service, signal } from '@angular/core';

@Service()
export class NetworkService {
  private readonly httpStatusHorsLigne = [0];
  private _horsLigne = signal<boolean>(false);
  public readonly horsLigne = this._horsLigne.asReadonly();

  changeHorsLigneStatus(httpStatus: number, url: string | null) {
    if (url == null || !url.includes('/api')) {
      return;
    }
    const isHorsLigne = this.httpStatusHorsLigne.includes(httpStatus);
    console.log('changeHorsLigneStatus', httpStatus, 'isHorsLigne', isHorsLigne);
    this._horsLigne.set(isHorsLigne);
  }
}
