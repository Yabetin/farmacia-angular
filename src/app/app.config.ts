import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter([]) // Rutas vacías (no las necesitamos para este ejemplo)
  ]
};
