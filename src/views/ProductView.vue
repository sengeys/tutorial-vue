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
                  v-model="ProductDoc.price"
                  type="number"
                  :rules="numberRules"
                  prefix="$"
                ></v-text-field>
              </v-col>

              <v-col cols="12" md="6" sm="6">
                <v-autocomplete
                  label="Category"
                  v-model="ProductDoc.category"
                  :items="CategoryOption"
                  item-title="name"
                  item-value="id"
                  clearable
                ></v-autocomplete>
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
                  <v-radio label="Real Estate" value="Real Estate"></v-radio>
                  <v-radio
                    label="None Real Estate"
                    value="None Real Estate"
                  ></v-radio>
                </v-radio-group>
              </v-col>

              <v-col cols="12" md="6" sm="6">
                <v-checkbox
                  label="Home"
                  v-model="ProductDoc.page"
                  value="Home"
                ></v-checkbox>
                <v-checkbox
                  label="News"
                  v-model="ProductDoc.page"
                  value="News"
                ></v-checkbox>
                <v-checkbox
                  label="Category"
                  v-model="ProductDoc.page"
                  value="Category"
                ></v-checkbox>
              </v-col>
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
import { isProxy, nextTick, toRaw } from "vue";

let productList = [
  {
    name: "Room A",
    desc: "BTB",
    price: 20000,
    category: "House",
    status: true,
    postDate: moment().toDate(),
    type: "RealEstate",
    page: "Home",
    url: [],
  },
  {
    name: "Room B",
    desc: "PP",
    price: 32000,
    category: "Condo",
    status: false,
    postDate: moment().toDate(),
    type: "RealEstate",
    page: "Home",
    url: [],
  },
];

const FakeAPI = {
  async fetch({ page, itemsPerPage, sortBy }) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const start = (page - 1) * itemsPerPage;
        const end = start + itemsPerPage;
        const items = productList.slice();

        if (sortBy.length) {
          const sortKey = sortBy[0].key;
          const sortOrder = sortBy[0].order;
          items.sort((a, b) => {
            const aValue = a[sortKey];
            const bValue = b[sortKey];
            return sortOrder === "desc" ? bValue - aValue : aValue - bValue;
          });
        }

        const paginated = items.slice(start, end);

        resolve({ items: paginated, total: items.length });
      }, 500);
    });
  },

  async add({ doc }) {
    return new Promise((resolve) => {
      setTimeout(() => {
        productList.push(toRaw(doc));

        resolve({ status: 201 });
      }, 500);
    });
  },
};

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

      // Table Display
      itemsPerPage: 5,
      headers: [
        {
          title: "Name",
          align: "start",
          sortable: false,
          key: "name",
        },
        { title: "Desciption", key: "desc", align: "end" },
        { title: "Price", key: "price", align: "end" },
        { title: "Category", key: "category", align: "end" },
        { title: "Status", key: "status", align: "end" },
        { title: "PostDate", key: "postDate", align: "end" },
        { title: "Type", key: "type", align: "end" },
        { title: "Page", key: "page", align: "end" },
        { title: "Url", key: "url", align: "end" },
      ],
      search: "",
      serverItems: [],
      loading: true,
      totalItems: 0,
    };
  },

  methods: {
    async submitData() {
      let vm = this;
      //alert(vm.ProductDoc.name);
      const { valid } = await vm.$refs.form.validate();

      if (valid) {
 
        let tmpDoc = Object.assign({}, vm.ProductDoc);
        FakeAPI.add({ doc: tmpDoc }).then(({ status }) => {
          if (status == 201) {
            vm.loadItems({
              page: 1,
              itemsPerPage: vm.itemsPerPage,
              sortBy: [],
            });
          }
        });
        vm.dialog = false;
      }
    },

    handleAdd() {
      let vm = this;
      vm.dialog = true;
    },

    loadItems({ page, itemsPerPage, sortBy }) {
      this.loading = true;
      FakeAPI.fetch({ page, itemsPerPage, sortBy }).then(({ items, total }) => {
        this.serverItems = items;
        this.totalItems = total;
        this.loading = false;
      });
    },
  },

  watch: {
    "ProductDoc.postDate"(newValue) {
      let vm = this;
      vm.postDateFormated = moment(newValue).format("DD/MM/YYYY");
      vm.menuPostDate = false;
    },

    dialog(val){
      let vm = this;

      if (val == true){
        vm.$nextTick(()=>{
          vm.$refs.form.reset();
          vm.ProductDoc.postDate = moment().toDate();
        });
      }
    }
  },
};
</script>

<style lang="scss" scoped></style>
