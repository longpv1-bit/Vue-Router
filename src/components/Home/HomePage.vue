<template>
  <div>
    <div>Home Page Content</div>
    <button @click="goToContact">go to contact</button>
  </div>
</template>
<script setup>
import { useRouter } from "vue-router";
const router = useRouter();
const goToContact = () => {
  // router.push({ name: "contact" });
  router.push("/contact");
};
</script>
