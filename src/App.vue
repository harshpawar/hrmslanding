<template>
  <v-app class="app darkbg">
    <router-view></router-view>
    <global-snackbar></global-snackbar>
    <fixed-btn></fixed-btn>
  </v-app>
</template>

<script>
import GlobalSnackbar from "@/components/global/Snackbar";
import FixedBtn from "@/components/global/FixedBtn.vue";
export default {
  components: {
    GlobalSnackbar,
    FixedBtn,
  },
};
</script>

<style lang="scss">
.v-application__wrap {
}
</style>
