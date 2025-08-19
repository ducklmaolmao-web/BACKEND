<template>
  <FormSachComponents v-model:book="formBook"></FormSachComponents>
  <div class="container">
    <button type="button" class="btn btn-secondary" @click="addSach()">Them</button>
    <button type="button" class="btn btn-success" @click="updateSach()">Sua</button>
  </div>
  <table class="table container">
    <thead>
      <tr>
        <th scope="col">#</th>
        <th scope="col">ten</th>
        <th scope="col">loai</th>
        <th scope="col">tac gia</th>
        <th scope="col">gia</th>
        <th scope="col">hanh dong</th>
      </tr>
    </thead>
    <tbody>
      <template v-for="(item, i) in list" :key="item.id">
        <tr>
          <td>{{ item.id }}</td>
          <td>{{ item.ten }}</td>
          <td>{{ item.loai }}</td>
          <td>{{ item.tacGia }}</td>
          <td>{{ item.gia }}</td>
          <td>
            <button type="button" class="btn btn-secondary"@click="detail(item)">detail</button>
            <button type="button" class="btn btn-success" @click="deleteBook(i)">delete</button>
          </td>
        </tr>
      </template>
    </tbody>
  </table>
</template>

<script setup>
import FormSachComponents from '@/components/FormSachComponents.vue'
import { ref } from 'vue' 
const idUpdate = ref(-1)
const list = ref([
  {
    id: 1,
    ten: 'ten 1',
    loai: 'loai 1',
    tacGia: 'tac gia 1',
    gia: 100000,
  },
  {
    id: 2,
    ten: 'ten 2',
    loai: 'loai 2',
    tacGia: 'tac gia 2',
    gia: 200000,
  },
  {
    id: 3,
    ten: 'ten 3',
    loai: 'loai 3',
    tacGia: 'tac gia 3',
    gia: 300000,
  },
])
function deleteBook(index){
  list.value.splice(index, 1);
}
const formBook = ref(
  {
    id: 0,
    ten: '',
    loai: '',
    tacGia: '',
    gia: 0,
  }
)
function detail(item){
  formBook.value = {...item}
    idUpdate.value = item.id
}
function addSach(){
  list.value.push({
    id: list.value.length +1,
    ...formBook.value,
  })
  resetForm()
}
function updateSach(){
  list.value[idUpdate.value] = {...formBook.value}
  resetForm()
  idUpdate.value = -1
}
function resetForm(){
  formBook.value = {
    id: 0,
    ten: '',
    loai: '',
    tacGia: '',
    gia: 0,
  }
  
}
</script>

<style scoped></style>
