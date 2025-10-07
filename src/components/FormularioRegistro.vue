<template>
  <div class="formulario-container">
    <h2>Registro de Usuario</h2>
    <form @submit.prevent="registrarUsuario">
      <div class="campo">
        <label for="nombre">Nombre:</label>
        <input
          id="nombre"
          v-model="nombre"
          type="text"
          placeholder="Ingrese su nombre"
          required
        />
      </div>

      <div class="campo">
        <label for="direccion">Dirección:</label>
        <input
          id="direccion"
          v-model="direccion"
          type="text"
          placeholder="Ingrese su dirección"
          required
        />
      </div>

      <div class="campo">
        <label for="edad">Edad:</label>
        <input
          id="edad"
          v-model.number="edad"
          type="number"
          min="18"
          max="120"
          placeholder="Ingrese su edad"
          required
        />
      </div>

      <button type="submit">Registrar</button>
    </form>

    <div v-if="mensaje" :class="['resultado', tipoMensaje]">
      {{ mensaje }}
    </div>
  </div>
</template>

<script>
export default {
  name: "FormularioRegistro",
  data() {
    return {
      nombre: "",
      direccion: "",
      edad: null,
      mensaje: "",
      tipoMensaje: "",
    };
  },
  methods: {
    registrarUsuario() {
      this.mensaje = "";
      this.tipoMensaje = "";

      if (!this.nombre.trim() || !this.direccion.trim() || !this.edad) {
        this.mensaje = "Todos los campos son obligatorios.";
        this.tipoMensaje = "error";
        return;
      }

      if (!/^[a-zA-ZÁÉÍÓÚáéíóúÑñ\s]+$/.test(this.nombre.trim())) {
        this.mensaje = "El nombre solo debe contener letras.";
        this.tipoMensaje = "error";
        return;
      }

      if (this.edad < 18) {
        this.mensaje = "La edad debe ser mayor o igual a 18 años.";
        this.tipoMensaje = "error";
        return;
      }

      if (this.edad > 120) {
        this.mensaje = "Por favor, ingrese una edad válida.";
        this.tipoMensaje = "error";
        return;
      }

      this.mensaje = `Registro exitoso de ${this.nombre.trim()}, ${
        this.edad
      } años, residente en ${this.direccion.trim()}.`;
      this.tipoMensaje = "exito";

      this.limpiarFormulario();
    },
    limpiarFormulario() {
      setTimeout(() => {
        this.nombre = "";
        this.direccion = "";
        this.edad = null;
      }, 2000);
    },
  },
};
</script>

<style scoped>
.formulario-container {
  width: 350px;
  margin: 50px auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 10px;
  background: #f9f9f9;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

h2 {
  text-align: center;
  color: #333;
  margin-bottom: 20px;
}

.campo {
  margin-bottom: 15px;
  display: flex;
  flex-direction: column;
}

label {
  font-weight: bold;
  margin-bottom: 5px;
  color: #555;
}

input {
  padding: 10px;
  border: 1px solid #aaa;
  border-radius: 5px;
  font-size: 14px;
  transition: border-color 0.3s;
}

input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

button {
  padding: 12px;
  width: 100%;
  border: none;
  background-color: #3b82f6;
  color: white;
  border-radius: 5px;
  font-weight: bold;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.3s;
  margin-top: 10px;
}

button:hover {
  background-color: #2563eb;
}

button:active {
  transform: scale(0.98);
}

.resultado {
  margin-top: 15px;
  padding: 12px;
  border-radius: 5px;
  text-align: center;
  font-weight: 500;
  animation: fadeIn 0.3s ease-in;
}

.resultado.exito {
  background: #d4edda;
  color: #155724;
  border: 1px solid #c3e6cb;
}

.resultado.error {
  background: #f8d7da;
  color: #721c24;
  border: 1px solid #f5c6cb;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
