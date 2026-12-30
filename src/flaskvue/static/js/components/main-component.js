/**
 * @fileoverview The top-level component containing all other components
 */

import { HeaderComponent } from "./header-component.js"
import { SidebarComponent } from "./sidebar-component.js"
import { ContentComponent } from "./content-component.js"
import { useMainStore } from "../store.js"

export const MainComponent = {
    name: "main-component",
    components: {
      HeaderComponent,
      SidebarComponent,
      ContentComponent
    },
    props: {"user": String},
    beforeCreate () {
        // Load any props into the Pinia store
        for (let x of Object.keys(this.$props)) {
            useMainStore()[x] = this.$props[x]
        }
    },
    template: /* html */ `
      <div id="main-component"> 
        <div id="header-container">
          <HeaderComponent />
        </div>
        <div id="left-sidebar-container" class="sidebar">
          <SidebarComponent title="SIDEBAR L" />
        </div>
        <div id="content-container">
          <ContentComponent />
        </div>
        <div id="right-sidebar-container" class="sidebar">
          <SidebarComponent title="SIDEBAR R" />
        </div>
      </div>
    `,
  }