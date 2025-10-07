<template>
  <div class="formularios-view">
    <FormularioRegistro />
  </div>
</template>

<script>
import FormularioRegistro from "@/components/FormularioRegistro.vue";

export default {
  name: "FormulariosView",
  components: {
    FormularioRegistro,
  },
};
</script>

<style scoped>
.formularios-view {
  min-height: 100vh;
  padding: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
</style>
