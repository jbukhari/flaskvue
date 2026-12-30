import { useMainStore } from "../store.js"

export const SidebarComponent = {
  name: "sidebar-component",
  props: {"title": String},
  data: () => {
      return {
        mainStore: useMainStore()
      }
  },
  template: /* html */ `
    <div id="sidebar-component">
      {{ this.title }}
    </div>
  `
}