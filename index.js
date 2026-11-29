const express = require('express');
const app = express();
const bodyParser = require('body-parser');
const session = require('express-session');
require('dotenv').config();
const connection = require('./database/database');

const categoriesController = require('./categories/CategoriesController')
const articlesController = require('./articles/ArticlesController');
const usersController = require('./users/usersController');

const Article = require('./articles/Article'); 
const Category = require('./categories/Category');
const User = require('./users/user');

app.set('view engine', 'ejs');

  if (!process.env.SESSION_SECRET) {
    throw new Error('SESSION_SECRET não definida no .env')
  }

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: true,
  cookie: {
    secure: false,
    httpOnly: true,
    sameSite: 'lax',
    maxAge: 24 * 60 * 60 * 1000
  }
}))

app.use(express.static('public'));

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.use('/', categoriesController);
app.use('/', articlesController);
app.use('/', usersController);

app.get('/', (req, res) => {
  Article.findAll({ 
    order: [
      ['id', 'DESC']
    ],
    limit: 4
  }).then((articles) => {
    Category.findAll().then(categories => {
      res.render('index', { articles: articles, categories: categories });
    });
  });
});

app.get('/:slug', (req, res) => {
  const slug = req.params.slug;
  Article.findOne({
    where: {
      slug: slug
    }
  }).then(article => {
    if (article != undefined) {
      Category.findAll().then(categories => {
        res.render('article', { article: article, categories: categories });
      });
    } else {
      res.redirect('/');
    }
  }).catch(error => res.redirect('/'));
});

app.get('/category/:slug', (req, res) => {
  const slug = req.params.slug;
  Category.findOne({
    where: {
      slug: slug
    },
    include: [{model: Article}]
  }).then((category) => {
    if (category != undefined) {
      Category.findAll().then((categories) => {
        res.render('index', { articles: category.articles, categories: categories })
      });
    } else {
      res.redirect('/')
    }
  }).catch((err) => res.redirect('/'))
})

connection
  .authenticate()
  .then(() => connection.sync())
  .then(() => {
    console.log('Banco conectado com sucesso');

    if (!process.env.VERCEL) {
      app.listen(8080, () => {
        console.log('Blog rodando em http://localhost:8080');
      });
    }
  })
  .catch((error) => {
    console.error('Erro ao iniciar o blog:', error);
  });

module.exports = app;