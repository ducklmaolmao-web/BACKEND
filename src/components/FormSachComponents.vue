<template>
  <section class="container">
    <form>
      <div class="mb-3">
        <label for="exampleFormControlInput1" class="form-label">ten</label>
        <input type="email" class="form-control" v-model="book.ten"/>
      </div>
      <div class="mb-3">
        <label for="exampleFormControlInput1" class="form-label">loai</label>
        <select class="form-select" aria-label="Default select example" v-model="book.loai">
          <option selected>Open this select menu</option>
          <option value="loai 1">loai 1</option>
          <option value="loai 2">loai 2</option>
          <option value="loai 3">loai 3</option>
        </select>
      </div>
      <div class="mb-3">
        <label for="exampleFormControlInput1" class="form-label">tac gia</label>
        <input type="email" class="form-control" v-model="book.tacGia"/>
      </div>
      <div class="mb-3">
        <label for="exampleFormControlInput1" class="form-label">gia</label>
        <input type="email" class="form-control" v-model="book.gia"/>
      </div>
    </form>
  </section>
</template>

<script setup>
defineModel('book', {
  default: () => ({
    id: 0,
    ten: '',
    loai: '',
    tacGia: '',
    gia: 0,
  }),
})
</script>

<style scoped></style>
