<template>
  <v-container>
    <a href="https://www.youtube.com/"> href= YouTube</a><br />

    <!-- use v-bind call property linkYoutube -->
<<<<<<< HEAD
    <a v-bind:href="linkYoutube"> v-bind:href= YouTube</a><br />

    <!-- use : call property linkYoutube -->
    <a :href="linkYoutube"> :href= YouTube</a><br /><br />

    <!-- call property Student (name , gender)-->
    <h2>Address</h2>
    <h3 v-text="address"></h3>
    <br />

    <!-- call property Student (name , gender)-->
    <h2>Student Info</h2>
    <p>Name : {{ student.name }}</p>
    <p>Gender : {{ student.gender }}</p>
=======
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


>>>>>>> c617dfe8f934ac421a19b8292e8450d9ef4dc0d2
  </v-container>
</template>

<script>
export default {
  name: "HelloWorld",

  data: () => ({
<<<<<<< HEAD
    linkYoutube: "https://www.youtube.com/",
    address: "Battambang",
    student: {
      name: "Dara",
      gender: "Male",
    },
=======
    //linkYoutube: "https://www.youtube.com/",
    //address: "Battambang",
    //student:{
    //  name: "Dara",
    //  gender: "Male"
    //}
>>>>>>> c617dfe8f934ac421a19b8292e8450d9ef4dc0d2
  }),
};
</script>
