/**
 * @fileoverview Provides a function that creates the Vue app object
 */

// JS modules are loaded using the importmap defined in base.html
import { createApp } from "vue"
import { createPinia } from "pinia"
import { MainComponent } from "./components/main-component.js"

export function make_app(params) {
  /* Create Vue app using the Options API */
  // https://vuejs.org/api/options-state.html
  // The app has no attributes except for the template calling the main component.

  const username = params.user

  const app = createApp({
    components: {MainComponent},
    template: /* html */ `
      <main-component user="${username}" />
    `,
  })
 
  const pinia = createPinia() 
  app.use(pinia)
  
  return app
}
