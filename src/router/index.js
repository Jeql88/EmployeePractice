import { createRouter, createWebHistory } from "vue-router";
import HomeView from "@/views/HomeView.vue";
import AboutView from "@/views/AboutView.vue";
import EmployeeView from "@/views/EmployeeView.vue";
import EmployeeForm from "@/views/EmployeeForm.vue";

const routes = [
  { path: "/", name: "home", component: HomeView },
  { path: "/about", name: "about", component: AboutView },
  { path: "/employees", name: "employees", component: EmployeeView },
  { path: "/employees/new", name: "employee-new", component: EmployeeForm },
  {
    path: "/employees/:id/edit",
    name: "employee-edit",
    component: EmployeeForm,
    props: true,
  },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
});

export default router;
