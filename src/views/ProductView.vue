<template>
  <div>
    <h1>This is Product page</h1>

    <v-col cols="12">
      <v-btn
        class="mt-4"
        color="success"
        @click="handleAdd()"
        prepend-icon="mdi-plus"
      >
        Add Product
      </v-btn>
    </v-col>

    <template>
      <v-data-table-server
        v-model:items-per-page="itemsPerPage"
        :headers="headers"
        :items="serverItems"
        :items-length="totalItems"
        :loading="loading"
        :search="search"
        item-value="name"
        @update:options="loadItems"
      ></v-data-table-server>
    </template>

    <v-dialog v-model="dialog" max-width="600">
      <v-card prepend-icon="mdi-plus" title="Add Product">
        <v-card-text>
          <v-form ref="form">
            <v-row>
              <v-col cols="12" md="6" sm="6">
                <v-text-field
                  v-model="ProductDoc.name"
                  :counter="10"
                  :rules="nameRules"
                  label="Product Name"
                  required
                ></v-text-field>
              </v-col>

              <v-col cols="12" md="6" sm="6">
                <v-text-field
                  v-model="ProductDoc.desc"
                  :counter="10"
                  :rules="DescRules"
                  label="Description"
                  required
                ></v-text-field>
              </v-col>

              <v-col cols="12" md="6" sm="6">
                <v-text-field
                  label="Product Price"
                  type="number"
                  :rules="numberRules"
                  prefix="$"
                ></v-text-field>
              </v-col>

              <v-col cols="12" md="6" sm="6">
                <v-combobox
                  label="Category"
                  :items="CategoryOption"
                  item-title="name"
                  item-value="id"
                  clearable
                ></v-combobox>
              </v-col>

              <v-col cols="12" md="6" sm="6">
                <v-switch
                  v-model="ProductDoc.status"
                  label="Available"
                  hide-details
                  inset
                ></v-switch>
              </v-col>

              <v-col cols="12" md="6" sm="6">
                <v-menu v-model="menuPostDate" :close-on-content-click="false">
                  <template v-slot:activator="{ props }">
                    <v-text-field
                      v-bind="props"
                      v-model="postDateFormated"
                      label="Post Date"
                      prepend-inner-icon="mdi-calendar-range"
                      readonly
                      required
                    ></v-text-field>
                  </template>

                  <v-date-picker
                    color="primary"
                    v-model="ProductDoc.postDate"
                  ></v-date-picker>
                </v-menu>
              </v-col>

              <v-col cols="12" md="6" sm="6">
                <v-radio-group v-model="ProductDoc.type" inline>
                  <v-radio label="Real Estate" value="radio-1"></v-radio>
                  <v-radio label="None Real Estate" value="radio-2"></v-radio>
                </v-radio-group>
              </v-col>

              <v-col cols="12" md="6" sm="6">
                <v-checkbox
                  label="Home"
                  v-model="ProductDoc.url"
                  value="Home"
                ></v-checkbox>
                <v-checkbox
                  label="News"
                  v-model="ProductDoc.url"
                  value="News"
                ></v-checkbox>
                <v-checkbox
                  label="Category"
                  v-model="ProductDoc.url"
                  value="Category"
                ></v-checkbox>
              </v-col>
            </v-row>

            <v-row>
              <v-btn class="mt-4" color="success" block @click="submitData()">
                Submit
              </v-btn>
            </v-row>
          </v-form>
        </v-card-text>

        <v-divider></v-divider>

        <v-card-actions>
          <v-spacer></v-spacer>

          <v-btn text="Close" variant="plain" @click="dialog = false"></v-btn>

          <v-btn
            color="primary"
            text="Save"
            variant="tonal"
            @click="submitData()"
          ></v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
//Import Package
import moment from "moment";
export default {
  name: "ProductView",
  data() {
    return {
      menuPostDate: false,
      dialog: false,
      postDateFormated: moment().format("DD/MM/YYYY"),
      ProductDoc: {
        name: "",
        desc: "",
        price: "",
        category: "",
        status: true,
        postDate: moment().toDate(),
        type: "RealEstate",
        page: "Home",
        url: [],
      },

      // Option
      CategoryOption: [
        { name: "House", id: "001" },
        { name: "Flat", id: "002" },
        { name: "Condo", id: "003" },
        { name: "Apartment", id: "004" },
      ],

      nameRules: [
        (v) => !!v || "Name is required",
        (v) => (v && v.length <= 10) || "Name must be 10 characters or less",
      ],
      DescRules: [
        (v) => !!v || "Description is required",
        (v) =>
          (v && v.length <= 10) || "Description must be 10 characters or less",
      ],
      numberRules: [(v) => v > 1 || "number should be greater then 1"],
    };
  },

  methods: {
    submitData() {
      let d = this;
      alert(d.ProductDoc.name);
    },

    handleAdd() {
      let vm = this;
      vm.dialog = true;
    },
  },

  watch: {
    "ProductDoc.postDate"(newValue) {
      let vm = this;
      vm.postDateFormated = moment(newValue).format("DD/MM/YYYY");
      vm.menuPostDate = false;
    },
  },
};
</script>

<style lang="scss" scoped></style>
