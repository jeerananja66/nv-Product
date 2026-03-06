<template>
<div>

<h1>แก้ไข Book</h1>

<form @submit.prevent="updateBook">

<p>Title</p>
<input v-model="book.title" />

<p>Author</p>
<input v-model="book.author" />

<p>Price</p>
<input v-model="book.price" />

<p>Category</p>
<input v-model="book.category" />

<p>Status</p>
<input v-model="book.status" />

<br><br>

<button type="submit">Update</button>

</form>

</div>
</template>

<script>
import axios from 'axios'

export default {

data(){
return{
book:{}
}
},

mounted(){
this.getBook()
},

methods:{

async getBook(){

try{

const res = await axios.get(
`http://localhost:8081/books/${this.$route.params.bookId}`
)

this.book = res.data

}catch(error){

console.log("โหลดข้อมูลไม่สำเร็จ",error)

}

},

async updateBook(){

try{

await axios.put(
`http://localhost:8081/book/${this.$route.params.bookId}`,
this.book
)

this.$router.push('/books')

}catch(error){

console.log("แก้ไขข้อมูลไม่สำเร็จ",error)

}

}

}

}
</script>