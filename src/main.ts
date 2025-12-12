import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
// FÍJATE AQUÍ: La ruta correcta es .component, no solo .app
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
