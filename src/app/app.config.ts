import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),   // catches global errors
    provideZonelessChangeDetection(),       // improves performance (no zone.js)
    provideRouter(routes),                  // enables routing
    provideClientHydration(withEventReplay()) // hydration for SSR + event replay
  ]
};
