<template>
  <div class="request-btn">
    <v-btn color="secondary" flat height="50px" width="140px" rounded="xl" @click="$router.push('/contact-us')">
      <span class="white--text font-14 uppercase">Request Demo</span>
    </v-btn>
    <img v-if="hasAnimation" class="request-btn__img" width="60" src="@/assets/images/button-animation.gif" alt="" />
  </div>
</template>

<script>
export default {
  props:{
    hasAnimation:{
      type: Boolean,
      default: true
    }
  }
};
</script>

<style lang="scss" scoped>
.request-btn {
  position: relative;
  width: 140px;
  &__img {
    position: absolute;
    top: 50%;
    transform: translate(85%,-50%) rotate(90deg);
    right: 0px;
  }
}
</style>
