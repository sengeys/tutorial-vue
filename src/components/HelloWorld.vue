<template>
  <v-container>
    <a href="https://www.youtube.com/"> Hello YouTube</a><br>

    <!-- use v-bind call property linkYoutube -->
    <!-- <a v-bind:href="linkYoutube"> Hello YouTube</a><br> -->

    <!-- use : call property linkYoutube -->
    <!-- <a :href="linkYoutube"> Hello YouTube</a><br><br> -->

    <!-- call property Student (name , gender)-->
    <!-- <h2>Address</h2> -->
    <!-- <h3 v-text="address"></h3><br> -->

    <!-- call property Student (name , gender)-->
    <!-- <h2>Student Info</h2> -->
    <!-- <p>Name : {{ student.name }}</p> -->
    <!-- <p>Gender : {{ student.gender }}</p> -->


  </v-container>
</template>

<script>

export default {
  name: 'HelloWorld',

  data: () => ({
    //linkYoutube: "https://www.youtube.com/",
    //address: "Battambang",
    //student:{
    //  name: "Dara",
    //  gender: "Male"
    //}
  }),
}
</script>
