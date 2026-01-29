<template>
  <div>
    <h1>Product List Page</h1>
    here is the list of products.
    <div v-for="product in products" :key="product.id">
      <!-- <router-link :to="`/product/${product.id}`"> -->
      <router-link
        :to="{ name: 'product-detail', params: { productId: product.id } }"
      >
        {{ product.name }}</router-link
      >
    </div>
    <button @click="router.back()">go back</button>
    <button @click="goBack">go back</button>
    <button @click="$router.back()">go back</button>
  </div>
</template>
<script setup>
import { useRouter } from "vue-router";

const router = useRouter();
// router.back()
// router.go(-1)
function goBack() {
  if (window.history.length > 1) {
    router.back();
  } else {
    router.push({ name: "home" });
  }
}
const products = [
  { id: 1, name: "Product 1" },
  { id: 2, name: "Product 2" },
  { id: 3, name: "Product 3" },
];
</script>
