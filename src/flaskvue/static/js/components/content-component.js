import { useMainStore } from "../store.js"

export const ContentComponent = {
  name: "content-component",
  props: {"user": String},
  data: () => {
    return {
        range: Array(1),
        mainStore: useMainStore()
    }
  },
  created() {},
  template: /* html */ `
    <div id="content-component  ">
      <h3>main component</h3>
      <p>hello {{ mainStore.user }}</p>
      <input type="button" value="add" @click="mainStore.addItem(':D')">
    </div>
  `,
  mounted() {},
  updated() {}
}