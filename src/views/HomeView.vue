<template>
  <div class="home">
<<<<<<< HEAD
    <img :src="require('@/assets/logo.png')" alt="Vue Logo" />
    <HelloWorld msg="Welcome to Your Vue.js App" />
=======
    <img alt="Vue logo" :src="imageLogo" />
    <HelloWorld msg="Welcome to Your Vue.js App" />

    <ul>
      <li
        v-for="(list, index) in colorlist"
        :key="index"
        :style="'color:' + list"
      >
        {{ list }}
      </li>
    </ul>

    

    <center>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Phone</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="list in studentlist" :key="list.id" @click="ClickOnRow(list)">
            <td>{{ list.id }}</td>
            <td>{{ list.name }}</td>
            <td>{{ list.phone }}</td>
          </tr>
        </tbody>
      </table>
    </center>
    <h2 v-if="studentName"> Student Name : {{ studentName }}</h2>

    <h2 v-show="studentName"> Student Name : {{ studentName }}</h2>
>>>>>>> c617dfe8f934ac421a19b8292e8450d9ef4dc0d2
  </div>
</template>

<script>
// @ is an alias to /src
import HelloWorld from "@/components/HelloWorld.vue";

export default {
  name: "HomeView",
  components: {
    HelloWorld,
  },
<<<<<<< HEAD
=======

  data() {
    return {
      colorlist: ["red", "blue", "green", "yellow", "black"],

      studentlist: [
        { id: "101", name: "Dara", phone: "012 234 567" },
        { id: "102", name: "Thida", phone: "015 654 864" },
        { id: "103", name: "SeyHa", phone: "017 235 975" },
        { id: "104", name: "Ratha", phone: "087 865 235" },
      ],

      studentName: "",
    };
  },

  methods: {
    ClickOnRow(obj) {
      let vm = this;
      vm.studentName = vm.studentName ? "" : obj.name;
    },
  },
>>>>>>> c617dfe8f934ac421a19b8292e8450d9ef4dc0d2
};
</script>

<style lang="scss" scoped>



</style>
