<template>
  <div>
    <!-- nav bar -->
    <nav-view></nav-view>

    <!-- content -->
    <router-view />
    
    <h3> User ID : {{ userStore.user_id }}</h3>
    <h3> User Name : {{ userStore.user_name }}</h3>
    <h3> First Name : {{ userStore.first_name }}</h3>
    <h3> Last Name : {{ userStore.last_name }}</h3>
  </div>
</template>

<script>
import NavView from "@/components/nav.vue";
import { useUserStore } from "@/stores/userStore";

export default {
  name: "App",
  components: {
    NavView,
  },
  data() {
    return {
      userName : "Thida",
      userStore : useUserStore()
    }
  },

  created () {
    let vm = this;
    vm.userStore.user_id = "1001";
    vm.userStore.user_name = "thida";
    vm.userStore.first_name = "Thi";
    vm.userStore.last_name = "Da"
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

</style>
