<template>
  <div>
    <h2>Get all books</h2>

    <p>
      <button @click="navigateTo('/book/create')">
        สร้าง Book
      </button>
    </p>

    <h4>จำนวนหนังสือ {{ books.length }}</h4>

    <div v-for="book in books" :key="book.id">
      <p>id: {{ book.id }}</p>
      <p>Title: {{ book.title }}</p>
      <p>Author: {{ book.author }}</p>

      <p>
        <button @click="navigateTo('/book/' + book.id)">
          ดูข้อมูล Book
        </button>
      </p>

      <p>
        <button @click="navigateTo('/book/edit/' + book.id)">
          แก้ไข Book
        </button>
      </p>

      <p>
        <button @click="deleteBook(book)">
          ลบ Book
        </button>
      </p>

      <hr>
    </div>

  </div>
</template>

<script>
import BooksService from '../../services/BooksService'

export default {
  data() {
    return {
      books: []
    }
  },

  async created() {
    this.refreshData()
  },

  methods: {

    navigateTo(route) {
      this.$router.push(route)
    },

    async refreshData() {
      try {
        this.books = (await BooksService.index()).data
      } catch (error) {
        console.log(error)
      }
    },

    async deleteBook(book) {
      if (confirm("ยืนยันการลบข้อมูล?")) {
        try {
          await BooksService.delete(book)
          this.refreshData()
        } catch (error) {
          console.log(error)
        }
      }
    }

  }
}
</script>

<style scoped>
</style>