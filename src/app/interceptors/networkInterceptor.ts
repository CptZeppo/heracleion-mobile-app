import {
  HttpErrorResponse,
  HttpEvent,
  HttpEventType,
  HttpHandlerFn,
  HttpRequest,
} from '@angular/common/http';
import { catchError, Observable, tap, throwError } from 'rxjs';
import { NetworkService } from '../services/network-service';
import { inject } from '@angular/core';

export function networkInterceptor(
  req: HttpRequest<unknown>,
  next: HttpHandlerFn,
): Observable<HttpEvent<unknown>> {
  const networkService = inject(NetworkService);
  return next(req).pipe(
    tap((resp) => {
      if(resp.type === HttpEventType.Response) {
        networkService.changeHorsLigneStatus(resp.status, resp.url);
      }
    }),
    catchError((error: HttpErrorResponse) => {
      networkService.changeHorsLigneStatus(error.status, error.url);
      return throwError(() => error);
    }),
  );
}
