export const useWebsiteStore = defineStore("websiteStore", {
  state: () => ({
    name: "name",
    description: "description",
  }),
  actions: {
    setInfo(name: string, description: string) {
      this.name = name;
      this.description = description;
    },
  },
  persist: true,
});
