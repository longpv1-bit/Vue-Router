<template>
  <div>
    <h1>Product Detail</h1>
    <h1 v-if="route.params.productId">
      Product Detail for ID {{ route.params.productId }} Product Detail for ID
    </h1>
    <h1 v-else>No Product ID provided.</h1>

    <h1 v-if="route.params.categoryId">
      Product Detail for ID {{ route.params.categoryId }} Product Detail for ID
    </h1>
  </div>
</template>
<script setup>
import { useRoute } from "vue-router";
const route = useRoute();
console.log("Product ID:", route.params.productId);
</script>
