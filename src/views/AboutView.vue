<template>
  <div class="about">
    <h1>This is an about page</h1>

    <v-img alt="Vue logo" src="../assets/logo.png" style="width: 100px;"/>

    <v-row>
      <v-col cols="12" md="6" sm="6">
        <v-text-field v-model="studentobjfirstname" placeholder="First Name"> </v-text-field>
      </v-col>

      <v-col cols="12" md="6" sm="6">
        <v-text-field v-model="studentobj.lastname" placeholder="Last Name"> </v-text-field>
      </v-col>

      <v-col cols="12" md="12" sm="12" style="text-align: center;">
        <h1> Full Name : {{ fullName }} </h1>
        <h1 style="color: red;"> {{ message }} </h1>
      </v-col>
    </v-row>
  </div>
</template>

<script>
export default {
  // Name Page
  name: "about",

  // Data
  data() {
    return {
      
      studentobj : {firstname: "", lastname: ""},
      message : "",
    };
  },

  // computed
  computed: {
    fullName() {
      return this.studentobj.firstname + " " + this.studentobj.lastname; 
    }
  },

  // Created
  created () {
    this.studentobj.firstname = "Dara";
    this.studentobj.lastname  = "Som"
  },

  // Watch : wait data of condition
  watch: {
    "studentobj.firstname" (newValue, oldValue) {
      console.log(newValue, oldValue);
      this.message = newValue.length < 3 ? "Not meet condition" : "";
    }
  },

  // Method
  methods: {
    UpperString(val) {
      return val.toUpperCase();
    }
  },
};
</script>

<style lang="scss" scoped></style>
