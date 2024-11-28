<template>
  <div>
    <!-- nav bar -->
    <nav-view></nav-view>

    <!-- content -->
    <router-view />
  </div>
</template>

<script>
import NavView from "@/components/nav.vue";

export default {
  name: "App",
  components: {
    NavView,
  },
};
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}

nav {
  padding: 30px;
}

nav a {
  font-weight: bold;
  color: #2c3e50;
}

nav a.router-link-exact-active {
  color: #42b983;
}

table {
  width: 80%;
  margin-top: 20px;
  border-collapse: collapse;
}

table,
tr,
th,
td {
  border: 1px solid #aaa;
}

th,
td {
  padding: 5px 15px;
}

th {
  background-color: darkcyan;
  color: white;
}

td{
  cursor: pointer;
}

tr:nth-child(even) {
  background-color: #f2f2f2;
}

tr:hover{
  background-color: #bbbbbb;
  transition: .15s;
}
</style>
