<template>
  <div>
    <h1>This is Customer Page</h1>

    <v-col cols="12" md="12" sm="12">
      <v-btn @click="handleAdd()" rounded="xs" color="success">
        <v-icon>mdi-plus</v-icon> Add Customer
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
      @update:options="loadItem"
    >
      <template v-slot:item.url="{ item }">
        <v-card class="my-2" elevation="2" rounded>
          <v-img :src="item.url" height="64" cover></v-img>
        </v-card>
      </template>

      <template v-slot:item.actions="{ item }">
        <v-btn
          icon="mdi-pencil"
          class="me-2"
          color="blue"
          size="small"
          @click="handleEdit(item)"
        />

        <v-btn
          icon=" mdi-delete"
          size="small"
          color="red"
          @click="deleteItem(item)"
        />
      </template>
    </v-data-table-server>

    <!-- For add data -->
    <v-dialog v-model="dialog" max-width="600">
      <v-form ref="form">
        <v-card prepend-icon="mdi-plus" :title="action + ' Customer'">
          <v-card-text>
            <v-row>
              <v-col cols="12" md="6" sm="6">
                <v-text-field
                  v-model="customerDoc.name"
                  :counter="10"
                  :rules="nameRules"
                  label="Customer Name"
                  required
                ></v-text-field>
              </v-col>

              <v-col cols="12" md="6" sm="6">
                <v-text-field
                  v-model="customerDoc.email"
                  label="Email"
                  required
                ></v-text-field>
              </v-col>

              <v-col cols="12" md="6" sm="6">
                <v-text-field
                  v-model="customerDoc.phone"
                  label="Phone Number"
                  required
                ></v-text-field>
              </v-col>
              <v-col cols="12" md="6" sm="6">
                <v-switch
                  v-model="customerDoc.status"
                  label="Available"
                  hide-details
                  color="red-darken-3"
                  inset
                ></v-switch>
              </v-col>
            </v-row>
            <v-row>
              <v-cols md="6" sm="6">
                <v-text-field
                  v-model="customerDoc.url"
                  label="Phone Number"
                  required
                ></v-text-field>
              </v-cols>
            </v-row>
          </v-card-text>

          <v-divider></v-divider>

          <v-card-actions>
            <v-spacer></v-spacer>

            <v-btn text="Close" variant="plain" @click="dialog = false"></v-btn>

            <v-btn color="primary" @click="submitData()"> Save </v-btn>
          </v-card-actions>
        </v-card>
      </v-form>
    </v-dialog>
  </div>
</template>
<script>
// Import Package
import { isProxy, toRaw } from "vue";
//Fake Data
let customerList = [
  {
    _id: 1001,
    name: "Dara",
    email: "dara@gmail.com",
    phone: "012 333 444",
    status: true,
    url: "https://i.pinimg.com/originals/a6/89/24/a68924ef9a036c3da754e348ee677d0f.jpg",
  },
  {
    _id: 1002,
    name: "SeyHa",
    email: "seyha@gmail.com",
    phone: "012 444 333",
    status: true,
    url: "https://i.pinimg.com/originals/a6/89/24/a68924ef9a036c3da754e348ee677d0f.jpg",
  },
  {
    _id: 1003,
    name: "kanha",
    email: "kanha@gmail.com",
    phone: "012 666 333",
    status: true,
    url: "https://i.pinimg.com/originals/a6/89/24/a68924ef9a036c3da754e348ee677d0f.jpg",
  },
  {
    _id: 1004,
    name: "Tokla",
    email: "tokla@gmail.com",
    phone: "012 555 333",
    status: true,
    url: "https://i.pinimg.com/originals/a6/89/24/a68924ef9a036c3da754e348ee677d0f.jpg",
  },
];
// setTimeout(()=>{
// },500)
const FakeAPI = {
  async fetch({ page, itemsPerPage, sortBy }) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const start = (page - 1) * itemsPerPage;
        const end = start + itemsPerPage;
        const items = customerList.slice();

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
  async add(doc) {
    return new Promise((resolve) => {
      setTimeout(() => {
        customerList.unshift(toRaw(doc));
        resolve({ status: 201 });
      }, 500);
    });
  },
  async edit(id, doc) {
    return new Promise((resolve) => {
      setTimeout(() => {
        let ind = customerList.findIndex((d) => d._id == id);
        customerList[ind] = doc;
        resolve({ status: 201 });
      }, 500);
    });
  },
};

export default {
  name: "CustomerView",
  data() {
    return {
      // Variable Data
      dialog: false,
      customerDoc: {
        _id: "",
        name: "",
        email: "",
        phone: "",
        status: true,
        url: "",
      },

      // Rule  Data
      nameRules: [
        (v) => !!v || "Name is required",
        (v) => (v && v.length <= 10) || "Name must be 10 characters or less",
      ],

      //Table Display
      itemsPerPage: 5,
      headers: [
        {
          title: "Customer Name",
          align: "start",
          sortable: false,
          key: "name",
        },
        { title: "Photo", key: "url" },
        { title: "Email", key: "email", align: "end" },
        { title: "Phone", key: "phone", align: "end" },
        { title: "Status", key: "status", align: "end" },
        { title: "Actions", key: "actions", sortable: false },
      ],
      search: "",
      serverItems: [],
      loading: true,
      totalItems: 0,
      action: "",
    };
  },
  methods: {
    async submitData() {
      let vm = this;
      const { valid } = await this.$refs.form.validate();

      if (valid) {
        // alert(vm.productDoc.name);
        let tmpDoc = Object.assign({}, vm.customerDoc);
        if (
          tmpDoc._id === "" ||
          tmpDoc._id === null ||
          tmpDoc._id === undefined
        ) {
          FakeAPI.add(tmpDoc).then(({ status }) => {
            if (status == 201) {
              vm.loadItem({
                page: 1,
                itemsPerPage: vm.itemsPerPage,
                sortBy: [],
              });
            }
          });
        } else {
          FakeAPI.edit(tmpDoc._id, tmpDoc).then(({ status }) => {
            if (status == 201) {
              vm.loadItem({
                page: 1,
                itemsPerPage: vm.itemsPerPage,
                sortBy: [],
              });
            }
          });
        }
        vm.dialog = false;
      }
    },
    handleAdd() {
      let vm = this;
      vm.dialog = true;
      vm.action = "Add";
    },
    loadItem({ page, itemsPerPage, sortBy }) {
      this.loading = true;
      FakeAPI.fetch({ page, itemsPerPage, sortBy }).then(({ items, total }) => {
        this.serverItems = items;
        this.totalItems = total;

        this.loading = false;
      });
    },
    handleEdit(doc) {
      let vm = this;
      vm.action = "Update";
      console.log(toRaw(doc));
      vm.customerDoc = Object.assign({}, toRaw(doc));
      vm.dialog = true;
    },
  },
  watch: {
    dialog(val) {
      let vm = this;
      if (val == true && vm.action == "Add") {
        vm.$nextTick(() => {
          vm.$refs.form.reset();
        });
      }
    },
  },
};
</script>

<style lang="scss" scoped></style>
