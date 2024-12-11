<template>
  <nav>
    <router-link to="/">Home</router-link> |
    <router-link to="/about">About</router-link> |
    <router-link to="/contact">Contact</router-link> |
    <router-link to="/product">Product</router-link> |
    <router-link to="/category">Category</router-link>
  </nav>
</template>

<script>
export default {
  name: "NavView",
};
</script>

<style lang="scss" scoped></style>
