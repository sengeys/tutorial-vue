<template>
  <div id="app">
    <h1>People of Vue</h1>
    <v-container>
      <v-data-table :headers="headers" :items="candidates" item-value="name" :hide-default-header="true"
        :hide-default-footer="true">
        <template v-slot:top>
          <v-toolbar flat>
            <v-toolbar-title>Mayor Voting</v-toolbar-title>
          </v-toolbar>
        </template>

        <template v-slot:item.action="{ item, index }">
          <v-btn @click="vote(index)" color="light">Vote</v-btn>
        </template>
      </v-data-table>

      <!-- Mayor Display -->
      <v-alert class="mt-4">
        Our mayor is <strong>{{ mayor }}</strong> !
      </v-alert>
    </v-container>
  </div>
</template>

<script>
export default {
  name: "MajorView",

  // Data
  data() {
    return {
      // Table Headers
      headers: [
        { text: "Candidate Name", value: "name" },
        { text: "Votes", value: "votes" },
        { text: "Action", value: "action", sortable: false },
      ],
      // Candidates Data
      candidates: [
        { name: "Mr. Pink", votes: 145 },
        { name: "Mr. Black", votes: 140 },
        { name: "Mr. White", votes: 135 },
        { name: "Mr. Brown", votes: 130 },
      ],
    };
  },

  // Method
  methods: {
    // Increment votes for a candidate
    vote(index) {
      this.candidates[index].votes++;
    },
  },

  // computed
  computed: {
    // Determine the mayor based on highest votes
    mayor() {
      const sorted = [...this.candidates].sort((max, candidate) =>{candidate.votes - max.votes});
      console.log(sorted[0].name);
      
      return this.candidates.reduce((max, candidate) => (candidate.votes > max.votes ? candidate : max)).name;
    },
  },

  mounted() {
    // Add keyboard event for "C" key to reset votes
    window.addEventListener("keyup", (event) => {
      if (event.key.toLowerCase() === "c") {
        this.candidates.forEach((candidate) => (candidate.votes = 0));
      }
    });
  },
};
</script>

<style lang="scss" scoped></style>
