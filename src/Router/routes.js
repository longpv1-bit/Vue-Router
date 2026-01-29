import homePage from "../components/Home/HomePage.vue";
import contactPage from "@/components/Home/Contact.vue";
import ProductDetail from "@/components/Product/ProductDetail.vue";
import ProductList from "@/components/Product/ProductList.vue";
import NotFound from "@/components/Layout/NotFound.vue";
import Login from "@/components/Authentication/Login.vue";
import NoAccess from "@/components/Layout/NoAccess.vue";
import {
  createRouter,
  createWebHistory,
  createMemoryHistory,
  createRouterMatcher,
  createWebHashHistory,
} from "vue-router";
function isAdmin() {
  const isAdmin = false;
  if (!isAdmin) {
    return { name: "no-access" };
  }
  return true;
}
function isAuthentication(to, from) {
  const isAuthenticated = true;
  if (to.name === "home") {
    return true;
  }
  if (!isAuthenticated && to.name !== "login") {
    return { name: "login" };
  }
  return true;
}
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      component: homePage,
      name: "home",
    },
    {
      path: "/contact",
      component: contactPage,
      name: "contact",
    },
    {
      path: "/contact-us",
      redirect: { name: "contact" },
    },
    {
      path: "/product-list",
      component: ProductList,
      name: "product-list",
      // beforeEnter là route guard CHỈ chạy khi vào route này
      beforeEnter: (to, from) => {
        return isAdmin();
      },
    },
    {
      path: "/product/:productId/:categoryId?",
      component: ProductDetail,
      name: "product-detail",
      props: true,
    },
    {
      path: "/product",
      component: ProductDetail,
    },
    {
      path: "/login",
      component: Login,
      name: "login",
    },
    {
      //Bắt mọi URL mà không route nào match trước đó
      path: "/:catchAll(.*)",
      component: NotFound,
    },
    {
      path: "/no-access",
      component: NoAccess,
      name: "no-access",
    },
  ],
  // Khi <router-link> đang active, Vue Router sẽ thêm toàn bộ chuỗi class này vào thẻ
  linkActiveClass: "active btn btn-primary",
});
// router.beforeEach((to, from, next) => {
// const isAuthenticated = false;
// if(!isAuthenticated && to.name !== "login") {
//   next({ name: "login" });
//   return
// }
// next();
// })

router.beforeEach((to, from) => {
  return isAuthentication(to, from);
});
export default router;
