/**
 * @fileoverview Exports Pinia stores for import into component files
 */

import { defineStore } from "pinia"

export const useMainStore = defineStore("mainStore", {
  state: () => ({items: []}), // the reactive data
  getters: {count: (state) => state.items.length},
  actions: {addItem(item) {this.items.push(item)}},
})