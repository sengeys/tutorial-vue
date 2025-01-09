import "./plugins/axios";
import { createApp } from "vue";
import App from "./App.vue";
import vuetify from "./plugins/vuetify";
import { loadFonts } from "./plugins/webfontloader";
import { createPinia } from 'pinia'
import router from "./router";
import VueSweetalert2 from "vue-sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

loadFonts();

const app = createApp(App);
const pinia = createPinia();

const options = {
  confirmButtonColor: "#41b882",
  cancelButtonColor: "#ff7674",
};

app.use(pinia);
app.use(VueSweetalert2, options);
app.use(router);
app.use(vuetify);
app.mount("#app");
