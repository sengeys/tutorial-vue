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
    name: "NavBar",
  
    // 2 - Data
    data() {
      return {
        navbarlist: [
          { title: " Home |", path: "/" },
          { title: " About |", path: "/about" },
          { title: " Conact", path: "/contact" },
        ],
      };
    },
  
    // 3 - Method
  
    // 4 = Watch
  };
  </script>
  
  <style lang="scss" scoped></style>