<template>
  <div class="whatsapp-btn cursor-pointer" @click="goTo">
    <request-button></request-button>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import RequestButton from "../base/RequestButton.vue";
export default {
  components: { RequestButton },
  data: () => ({}),
  computed: {
    ...mapGetters(["fixedBtn"]),
  },
  methods: {
    goTo() {
      window.open("http://web.whatsapp.com/send?phone=+966555074410");
    },
  },
};
</script>

<style lang="scss">
.whatsapp-btn {
  position: fixed;
  bottom: 70px;
  right: 50px;
  z-index: 9999;
  animation: fadeUpBtn 1s 1s forwards;
  opacity: 0;
  transform: translateY(50px);
}

@keyframes fadeUpBtn {
  0% {
    opacity: 0;
    transform: translateY(50px);
  }
  100% {
    opacity: 1;
    transform: translateY(0px);
  }
}
</style>
