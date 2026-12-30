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
    <div id="content-component">
      <h4>Hello{{ mainStore.user ? ", " + mainStore.user : "" }}</h4>
      <input type="button" value="add" @click="mainStore.addItem(':D')">
      <div v-for="x in Array(500)">
        <p>
          Lorem ipsum dolor sit amet consectetur adipiscing elit lorem vero.
          Enim do iusto sed aliqua officia labore ipsum aliqua minim, cillum
          voluptate. Adipiscing et nostrud adipiscing elit dignissimos ad at.
          Laboris deserunt culpa pariatur, veniam et do labore adipiscing sint.
          Dolore adipiscing consectetur aliqua commodo incididunt iusto et, ea
          cillum non culpa eu. Dolor vero tempor do laborum, consectetur aute
          accusamus sunt velit est esse consequat. Incididunt sunt ullamco esse
          lorem dolor at id.
        </p>
      </div>
    </div>
  `,
  mounted() {},
  updated() {}, 
}