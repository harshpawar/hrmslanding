<template>
  <v-app class="app darkbg">
    <router-view></router-view>
    <global-snackbar></global-snackbar>
    <footer-app></footer-app>
    <fixed-btn></fixed-btn>
  </v-app>
</template>

<script>
import GlobalSnackbar from "@/components/global/Snackbar";
import FixedBtn from "@/components/global/FixedBtn.vue";
import FooterApp from "@/layouts/FooterApp.vue";
export default {
  components: {
    GlobalSnackbar,
    FixedBtn,
    FooterApp,
  },
};
</script>

<style lang="scss">
.v-application__wrap {
}
</style>
