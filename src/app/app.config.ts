import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { routes } from './app.routes';
import { networkInterceptor } from './interceptors/networkInterceptor';
import { FullscreenOverlayContainer, OverlayContainer } from '@angular/cdk/overlay';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([networkInterceptor])),
    { provide: OverlayContainer, useClass: FullscreenOverlayContainer },
  ],
};
