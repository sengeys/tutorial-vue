<template>
  <nav>
    <router-link
      v-for="(list, index) in navbarlist"
      :key="index"
      :to="list.path"
      >{{ list.title }}</router-link
    >
  </nav>
</template>

<script>
export default {
  // 1 - Name
  name: "NavView",

  // 2 - Data
  data() {
    return {
      navbarlist: [
        { title: " Home |", path: "/" },
        { title: " About |", path: "/about" },
        { title: " Contact |", path: "/contact" },
        { title: " Product |", path: "/product" },
        { title: " Product Detail |", path: "/productDetail" },
        { title: " Category |", path: "/category" },
        { title: " Major |", path: "/major" },
        { title: " Customer", path: "/customer" },
      ],
    };
  },

  // 3 - Method

  // 4 = Watch
};
</script>

<style lang="scss" scoped></style>
