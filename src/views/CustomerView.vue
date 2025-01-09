<template>
  <div>
    <h1>This is Customer Page</h1>

    <v-col cols="12" md="12" sm="12">
      <v-btn @click="handleAdd" rounded="xs" color="success">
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
          icon="mdi-delete"
          size="small"
          color="red"
          @click="confirmDelete(item)"
        />
      </template>
    </v-data-table-server>

    <!-- Add / Edit Dialog -->
    <v-dialog v-model="dialog" max-width="600">
      <v-form ref="form" v-model="formValid">
        <v-card :title="action + ' Customer'">
          <v-card-text>
            <v-row>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="customerDoc.name"
                  :rules="nameRules"
                  label="Customer Name"
                  required
                ></v-text-field>
              </v-col>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="customerDoc.email"
                  label="Email"
                  required
                ></v-text-field>
              </v-col>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="customerDoc.phone"
                  label="Phone Number"
                  required
                ></v-text-field>
              </v-col>
              <v-col cols="12" md="6">
                <v-switch
                  v-model="customerDoc.status"
                  label="Available"
                  hide-details
                  inset
                  color="success"
                ></v-switch>
              </v-col>
              <v-col cols="12">
                <v-text-field
                  v-model="customerDoc.url"
                  label="URL Photo"
                  required
                ></v-text-field>
              </v-col>
            </v-row>
          </v-card-text>
          <v-divider></v-divider>
          <v-card-actions>
            <v-btn text @click="dialog = false">Close</v-btn>
            <v-btn :disabled="loading" color="primary" @click="submitData"
              >Save</v-btn
            >
          </v-card-actions>
        </v-card>
      </v-form>
    </v-dialog>

    <!-- Delete Confirmation Dialog -->
    <v-dialog v-model="deleteDialog" max-width="400">
      <v-card>
        <v-card-title>Confirm Deletion</v-card-title>
        <v-card-text>
          Are you sure you want to delete <b>{{ deleteDoc.name }}</b
          >?
        </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn text color="blue" @click="deleteDialog = false">Cancel</v-btn>
          <v-btn color="red" @click="deleteItem">Delete</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Snackbar Alert -->
    <v-snackbar
      v-model="snackbar.visible"
      :timeout="snackbar.timeout"
      color="success"
    >
      {{ snackbar.message }}
    </v-snackbar>
  </div>
</template>

<script>
import { toRaw } from "vue";

let customerList = [
  {
    _id: 1736385198235,
    name: "Dara",
    email: "dara@gmail.com",
    phone: "012333444",
    status: true,
    url: "https://pbblogassets.s3.amazonaws.com/uploads/2017/08/27130641/Photography-Cover.jpg",
  },
  {
    _id: 1736385083778,
    name: "SeyHa",
    email: "seyha@gmail.com",
    phone: "012444333",
    status: true,
    url: "https://cdn.pixabay.com/photo/2015/04/23/22/00/tree-736885__480.jpg",
  },
];

const FakeAPI = {
  async fetch({ page, itemsPerPage }) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const start = (page - 1) * itemsPerPage;
        const end = start + itemsPerPage;
        resolve({
          items: customerList.slice(start, end),
          total: customerList.length,
        });
      }, 500);
    });
  },
  async add(doc) {
    return new Promise((resolve) => {
      setTimeout(() => {
        doc._id = Date.now();
        customerList.unshift(toRaw(doc));
        resolve({ status: 201 });
      }, 500);
    });
  },
  async edit(id, doc) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const index = customerList.findIndex((d) => d._id === id);
        customerList[index] = { ...customerList[index], ...toRaw(doc) };
        resolve({ status: 201 });
      }, 500);
    });
  },
  async delete(id) {
    return new Promise((resolve) => {
      setTimeout(() => {
        customerList = customerList.filter((d) => d._id !== id);
        resolve({ status: 200 });
      }, 500);
    });
  },
};

export default {
  data() {
    return {
      dialog: false,
      deleteDialog: false,
      customerDoc: {
        _id: "",
        name: "",
        email: "",
        phone: "",
        status: true,
        url: "",
      },
      deleteDoc: {}, // For temporary storage of item to delete
      itemsPerPage: 5,
      headers: [
        { title: "Customer Name", align: "start", key: "name" },
        { title: "Photo", key: "url" },
        { title: "Email", key: "email", align: "end" },
        { title: "Phone", key: "phone", align: "end" },
        { title: "Status", key: "status", align: "end" },
        { title: "Actions", key: "actions", sortable: false },
      ],
      search: "",
      serverItems: [],
      loading: false,
      totalItems: 0,
      action: "",
      formValid: false,
      snackbar: {
        visible: false,
        message: "",
        timeout: 3000,
      },
      nameRules: [
        (v) => !!v || "Name is required",
        (v) => (v && v.length <= 100) || "Max 100 characters",
      ],
    };
  },
  methods: {
    async loadItem({ page, itemsPerPage }) {
      this.loading = true;
      const { items, total } = await FakeAPI.fetch({ page, itemsPerPage });
      this.serverItems = items;
      this.totalItems = total;
      this.loading = false;
    },
    handleAdd() {
      this.customerDoc = {
        _id: "",
        name: "",
        email: "",
        phone: "",
        status: true,
        url: "",
      };
      this.action = "Add";
      this.dialog = true;
    },
    handleEdit(doc) {
      console.log(toRaw(doc));
      this.customerDoc = { ...toRaw(doc) };
      this.action = "Edit";
      this.dialog = true;
    },

    confirmDelete(item) {
      this.deleteDoc = { ...toRaw(item) };
      this.deleteDialog = true;
    },
    async deleteItem(item) {
      this.loading = true;
      await FakeAPI.delete(this.deleteDoc._id);
      this.deleteDialog = false;
      this.$swal({
        title: this.deleteDoc.name,
        text: `Customer has been deleted successfully!`,
        icon: "success",
        showConfirmButton: false,
        timer: 1500,
      });
      //this.snackbar.message = `Customer ${this.deleteDoc.name} has been deleted successfully!`;
      //this.snackbar.visible = true;
      this.loadItem({ page: 1, itemsPerPage: this.itemsPerPage });
      this.loading = false;
    },
    async submitData() {
      if (this.formValid) {
        this.loading = true;
        const action = this.customerDoc._id
          ? FakeAPI.edit(this.customerDoc._id, this.customerDoc)
          : FakeAPI.add(this.customerDoc);
        await action;
        this.dialog = false;
        this.loadItem({ page: 1, itemsPerPage: this.itemsPerPage });
        this.loading = false;
      }
    },
  },
  mounted() {
    this.loadItem({ page: 1, itemsPerPage: this.itemsPerPage });
  },
};
</script>

<style lang="scss" scoped></style>
