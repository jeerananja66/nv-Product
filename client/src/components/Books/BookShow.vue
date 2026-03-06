<template>
<div>

<h1>ดูข้อมูล Book</h1>

<div v-if="book">

<p>Title : {{ book.title }}</p>
<p>Author : {{ book.author }}</p>
<p>Price : {{ book.price }}</p>
<p>Category : {{ book.category }}</p>
<p>Status : {{ book.status }}</p>

</div>

<br>

<router-link to="/books">
<button>Back</button>
</router-link>

</div>
</template>

<script>
import axios from 'axios'

export default {

data(){
return{
book: null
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

console.log("โหลดข้อมูลไม่สำเร็จ", error)

}

}

}

}
</script>