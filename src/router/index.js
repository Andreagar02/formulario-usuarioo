import { createRouter, createWebHashHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import FormulariosView from "@/views/FormulariosView.vue";

const routes = [
  {
    path: "/",
    name: "home",
    component: HomeView,
  },
  {
    path: "/about",
    name: "about",
    component: () =>
      import(/* webpackChunkName: "about" */ "../views/AboutView.vue"),
  },
  {
    path: "/formularios",
    name: "formularios",
    component: FormulariosView,
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

export default router;
