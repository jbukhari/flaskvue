import { useMainStore } from "../store.js"

export const SidebarComponent = {
  name: "sidebar-component",
  data: () => {
      return {
        mainStore: useMainStore()
      }
  },
  template: /* html */ `
    <div id=sidebar-component>
      SIDEBAR {{ mainStore.count }}
    </div>
  `
}