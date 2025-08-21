import { provideHttpClient } from '@angular/common/http';
import { APP_INITIALIZER, makeEnvironmentProviders } from '@angular/core';
import { ElementsConfig, initialize } from '@stencil-demo/elements';
// import { defineCustomElements } from '@stencil-demo/elements/loader';

/**
 * Sets up providers necessary to use the elements library in the application.
 */
export function provideAngularElements(config?: ElementsConfig) {
  return makeEnvironmentProviders([
    {
      provide: APP_INITIALIZER,
      useValue: () => initialize(config),
      multi: true
    },
    // Define all custom elements in the app. For test purpose, incompatible with the standalone components
    // provideAppInitializer(() => {
    //   defineCustomElements();
    // }),
    provideHttpClient(),
  ]);
}
