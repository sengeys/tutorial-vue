<template>
  <nav>
<<<<<<< HEAD
    <router-link to="/">Home</router-link> |
    <router-link to="/about">About</router-link> |
    <router-link to="/contact">Contact</router-link> |
    <router-link to="/product">Product</router-link> |
    <router-link to="/category">Category</router-link>
=======
    <router-link
      v-for="(list, index) in navbarlist"
      :key="index"
      :to="list.path"
      >{{ list.title }}</router-link
    >
>>>>>>> c617dfe8f934ac421a19b8292e8450d9ef4dc0d2
  </nav>
</template>

<script>
export default {
<<<<<<< HEAD
  name: "NavView",
=======
  // 1 - Name
  name: "NavView",

  // 2 - Data
  data() {
    return {
      navbarlist: [
        { title: " Home |", path: "/" },
        { title: " About |", path: "/about" },
        { title: " Contact |", path: "/contact" },
        { title: " Product", path: "/product" },
      ],
    };
  },

  // 3 - Method

  // 4 = Watch
>>>>>>> c617dfe8f934ac421a19b8292e8450d9ef4dc0d2
};
</script>

<style lang="scss" scoped></style>
