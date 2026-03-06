const { Book } = require('../models')

module.exports = {

  // GET /books
  async index(req, res) {
    try {
      const books = await Book.findAll()
      res.send(books)
    } catch (err) {
      res.status(500).send(err)
    }
  },

  // GET /book/:bookId
  async show(req, res) {
    try {
      const book = await Book.findByPk(req.params.bookId)
      res.send(book)
    } catch (err) {
      res.status(500).send(err)
    }
  },

  // POST /book
  async create(req, res) {
    try {
      const book = await Book.create(req.body)
      res.send(book)
    } catch (err) {
      res.status(500).send(err)
    }
  },

  // PUT /book/:bookId
  async put(req, res) {
    try {
      await Book.update(req.body, {
        where: {
          id: req.params.bookId
        }
      })
      res.send(req.body)
    } catch (err) {
      res.status(500).send(err)
    }
  },

  // DELETE /book/:bookId
  async remove(req, res) {
    try {
      const book = await Book.findByPk(req.params.bookId)
      await book.destroy()
      res.send(book)
    } catch (err) {
      res.status(500).send(err)
    }
  }
}