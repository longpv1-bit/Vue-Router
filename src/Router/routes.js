import homePage from "../components/Home/HomePage.vue";
import contactPage from "../components/Home/Contact.vue";
import ProductDetail from "@/components/Product/ProductDetail.vue";
import ProductList from "@/components/Product/ProductList.vue";
import { createRouter, createWebHistory, createMemoryHistory, createRouterMatcher, createWebHashHistory } from "vue-router";
const routes = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { 
      path: "/", component: homePage
    },
    { 
      path: "/contact", component: contactPage
    },
    { 
      path: "/product-list", component: ProductList
    },
    { 
      path: "/product/:productId/:categoryId?", component: ProductDetail
    },
    { 
      path: "/product", component: ProductDetail
    }
  ]
})
export default routes;