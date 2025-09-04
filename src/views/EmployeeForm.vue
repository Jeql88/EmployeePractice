<template>
  <div>
    <h1>{{ isEdit ? "Edit" : "New" }} Employee</h1>
    <form @submit.prevent="submit">
      <div><label>Name</label><br /><input v-model="form.name" required /></div>
      <div><label>Title</label><br /><input v-model="form.title" /></div>
      <div>
        <label>Email</label><br /><input v-model="form.email" type="email" />
      </div>
      <div style="margin-top: 8px">
        <button type="submit">Save</button>
        <button type="button" @click="$router.push('/employees')">
          Cancel
        </button>
      </div>
    </form>
  </div>
</template>

<script>
import api from "@/services/api";

export default {
  name: "EmployeeForm",
  data() {
    return {
      form: { id: null, name: "", title: "", email: "" },
      isEdit: false,
    };
  },
  methods: {
    load(id) {
      api
        .getEmployee(id)
        .then((r) => {
          this.form = r.data;
        })
        .catch(() => this.$router.push("/employees"));
    },
    submit() {
      // create payload without id for POST
      const payload = {
        name: this.form.name,
        title: this.form.title,
        email: this.form.email,
      };

      if (this.isEdit) {
        // include id for update (PUT expects an Employee with matching Id)
        const payloadWithId = { ...payload, id: this.form.id };
        api
          .updateEmployee(this.form.id, payloadWithId)
          .then(() => this.$router.push("/employees"))
          .catch((err) => console.error(err));
      } else {
        api
          .createEmployee(payload)
          .then(() => this.$router.push("/employees"))
          .catch((err) => console.error(err));
      }
    },
  },
  mounted() {
    const id = this.$route.params.id;
    if (id) {
      this.isEdit = true;
      this.form.id = Number(id);
      this.load(id);
    }
  },
};
</script>
