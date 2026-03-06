<template>
<div>

<h1>สร้าง Book</h1>

<form @submit.prevent="createBook">

<p>Title</p>
<input v-model="book.title">

<p>Author</p>
<input v-model="book.author">

<p>Price</p>
<input v-model="book.price">

<p>Category</p>
<input v-model="book.category">

<p>Status</p>
<input v-model="book.status">

<p><button @click="createBook">
สร้างหนังสือ
</button></p>

</form>

</div>
</template>

<script>
import BooksService from '../../services/BooksService'

export default {

data(){
return{
book:{
title:'',
author:'',
price:'',
category:'',
status:''
}
}
},

methods:{
async createBook(){

try{

await BooksService.create(this.book)

this.$router.push('/books')

}catch(error){

console.log(error)

}
}
}

}
</script>