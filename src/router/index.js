import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import ContactView from "../views/ContactView.vue";
import MajorView from "@/views/MajorView.vue";
import ProductView from "../views/ProductView.vue";
import ProductDetailView from "@/views/ProductDetailView.vue";
import CategoryView from "../views/CategoryView.vue";
import CustomerView from "@/views/CustomerView.vue";

const routes = [
  {
    path: "/",
    name: "home",
    component: HomeView,
  },
  {
    path: "/contact",
    name: "contact",
    component: ContactView,
  },
  {
    path: "/about",
    name: "about",
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () =>
      import(/* webpackChunkName: "about" */ "../views/AboutView.vue"),
  },
  {
    path: "/category",
    name: "category",
    component: CategoryView,
  },
  {
    path: "/product",
    name: "product",
    component: ProductView,
  },

  {
    path: "/productDetail/:id/:name",
    name: "productDetail",
    component: ProductDetailView,
    props: true
  },

  {
    path: "/major",
    name: "major",
    component: MajorView,
  },
  {
    path: "/customer",
    name: "customer",
    component: CustomerView,
  },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
});

export default router;
