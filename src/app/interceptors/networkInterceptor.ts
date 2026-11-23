import {
  HttpErrorResponse,
  HttpEvent,
  HttpEventType,
  HttpHandlerFn,
  HttpRequest,
} from '@angular/common/http';
import { catchError, Observable, tap, throwError, timeout, TimeoutError } from 'rxjs';
import { NetworkService } from '../services/network-service';
import { inject } from '@angular/core';
import { environment } from '../../environments/environment';

export function networkInterceptor(
  req: HttpRequest<unknown>,
  next: HttpHandlerFn,
): Observable<HttpEvent<unknown>> {
  const networkService = inject(NetworkService);
  return next(req).pipe(
    timeout(environment.maxTimeout),
    tap((resp) => {
      if (resp.type === HttpEventType.Response) {
        networkService.changeHorsLigneStatus(resp.status, resp.url);
      }
    }),
    catchError((error: Error) => {
      if(error instanceof TimeoutError) {
        networkService.changeHorsLigneStatus(0, req.url);
      }
      if(error instanceof HttpErrorResponse) {
        networkService.changeHorsLigneStatus(error.status, error.url);
      }
      return throwError(() => error);
    }),
  );
}
