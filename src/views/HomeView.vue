<template>
  <div class="home">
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
      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Phone</th>
          </tr>
        </thead>

        <tbody>
          <tr border="1" v-for="list in studentlist" :key="list.id" @click="ClickOnRow(list)">
            <td>{{ list.id }}</td>
            <td>{{ list.name }}</td>
            <td>{{ list.phone }}</td>
          </tr>
        </tbody>
      </table>
    </center>
    <h2 v-if="studentName"> Student Name : {{ studentName }}</h2>

    <h2 v-show="studentName"> Student Name : {{ studentName }}</h2>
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
};
</script>

<style lang="scss" scoped>



</style>
