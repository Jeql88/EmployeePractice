<template>
  <div class="employees">
    <h1>Employees</h1>
    <button @click="$router.push('/employees/new')">Add Employee</button>
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Title</th>
          <th>Email</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="e in employees" :key="e.id">
          <td>{{ e.id }}</td>
          <td>{{ e.name }}</td>
          <td>{{ e.title }}</td>
          <td>{{ e.email }}</td>
          <td>
            <button @click="$router.push(`/employees/${e.id}/edit`)">
              Edit
            </button>
            <button @click="remove(e.id)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import api from "@/services/api";

export default {
  name: "EmployeeView",
  data() {
    return { employees: [] };
  },
  methods: {
    fetch() {
      api
        .getEmployees()
        .then((r) => (this.employees = r.data))
        .catch((err) => console.error(err));
    },
    remove(id) {
      if (!confirm("Delete employee?")) return;
      api
        .deleteEmployee(id)
        .then(() => this.fetch())
        .catch((err) => console.error(err));
    },
  },
  mounted() {
    this.fetch();
  },
};
</script>

<style scoped>
table {
  border-collapse: collapse;
  width: 100%;
}
th,
td {
  border: 1px solid #ccc;
  padding: 6px;
  text-align: left;
}
</style>
