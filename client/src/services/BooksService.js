import Api from './Api'

export default {

  index() {
    return Api().get('books')
  },

  show(id) {
    return Api().get('book/' + id)
  },

  create(book) {
    return Api().post('book', book)
  },

  update(book) {
    return Api().put('book/' + book.id, book)
  },

  delete(book) {
    return Api().delete('book/' + book.id)
  }

}