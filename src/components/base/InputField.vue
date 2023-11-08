<template>
  <div class="radius-20">
    <v-text-field hide-details :placeholder="placeholder" variant="outlined"></v-text-field>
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

<style lang="scss">
.v-field__loader{
  display: none
}
.v-text-field input:focus, .v-text-field input:active{
  outline: none !important;
  border: none !important
}
.v-field__outline__start{
  border-radius: 12px 0 0 12px !important;
  border-color: #D6D6D6 !important
}
.v-field__outline__end{
  border-radius: 0px 12px 12px 0 !important;
  border-color: #D6D6D6 !important
}
$text-field-border-radius: 25px !important;
</style>
