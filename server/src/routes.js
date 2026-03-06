const isAuthenController = require('./controllers/isAuthenController')
const UserController = require('./controllers/UserController')
const UserAuthenController = require('./controllers/UserAuthenController')
const BlogController = require('./controllers/BlogController')
const UploadController = require('./controllers/UploadController')
const ProductController = require('./controllers/ProductController')
const BooksController = require('./controllers/BooksController') // เพิ่ม BooksController

const fileUploadMiddleware = require('./middleware/fileUpload')

module.exports = (app) => {

  // ================= USER =================
  app.get('/users', isAuthenController, UserController.index)
  app.post('/user', UserController.create)
  app.put('/user/:userId', UserController.put)
  app.delete('/user/:userId', UserController.remove)
  app.get('/user/:userId', UserController.show)

  // login / register
  app.post('/login', UserAuthenController.login)
  app.post('/register', UserAuthenController.register)

  // ================= BLOG =================
  app.post('/blog', BlogController.create)
  app.put('/blog/:blogId', BlogController.put)
  app.delete('/blog/:blogId', BlogController.remove)
  app.get('/blog/:blogId', BlogController.show)
  app.get('/blogs', BlogController.index)

  // ================= UPLOAD =================
  app.post('/upload', fileUploadMiddleware, UploadController.upload)
  app.post('/upload/delete', UploadController.deleteFile)

  // ================= PRODUCT =================
  app.post('/product', ProductController.create)
  app.put('/product/:productId', ProductController.put)
  app.delete('/product/:productId', ProductController.remove)
  app.get('/product/:productId', ProductController.show)
  app.get('/products', ProductController.index)

  // ================= BOOKS =================
  app.post('/book', BooksController.create)          // create
  app.put('/book/:bookId', BooksController.put)      // update
  app.delete('/book/:bookId', BooksController.remove)// delete
  app.get('/book/:bookId', BooksController.show)     // show 1
  app.get('/books', BooksController.index)           // show all
}