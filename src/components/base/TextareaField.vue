<template>
  <div class="radius-20">
    <v-textarea hide-details :placeholder="placeholder" variant="outlined"></v-textarea>
  </div>
</template>

<script>
export default {
  props: {
    placeholder: {
      type: String,
      default: "",
    },
  },
};
</script>

<style></style>
