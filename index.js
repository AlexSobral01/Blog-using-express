const express = require('express');
const path = require('path');
const app = express();
const bodyParser = require('body-parser');
const session = require('express-session');
const pgSession = require('connect-pg-simple')(session);
const { Pool } = require('pg');
require('dotenv').config();
const connection = require('./database/database');

const categoriesController = require('./categories/CategoriesController');
const articlesController = require('./articles/ArticlesController');
const usersController = require('./users/usersController');

const Article = require('./articles/Article');
const Category = require('./categories/Category');
const User = require('./users/user');

if (!process.env.SESSION_SECRET) {
  throw new Error('SESSION_SECRET não definida');
}

const isProd = process.env.NODE_ENV === 'production';

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.set('trust proxy', 1);

// Espera o banco e as tabelas ficarem prontos antes de atender
const ready = connection.authenticate().then(() => connection.sync());
ready.catch((error) => console.error('Erro ao iniciar o banco:', error));

app.use(async (req, res, next) => {
  try {
    await ready;
    next();
  } catch (error) {
    next(error);
  }
});

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
  max: 1,
});

app.use(session({
  store: new pgSession({ pool, createTableIfMissing: true }),
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: isProd,
    httpOnly: true,
    sameSite: 'lax',
    maxAge: 24 * 60 * 60 * 1000
  }
}));

app.use(express.static(path.join(__dirname, 'public')));

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.get('/favicon.ico', (req, res) => res.status(204).end());

app.use('/', categoriesController);
app.use('/', articlesController);
app.use('/', usersController);

app.get('/', (req, res) => {
  Article.findAll({ order: [['id', 'DESC']], limit: 4 })
    .then((articles) => {
      Category.findAll().then((categories) => {
        res.render('index', { articles, categories });
      });
    });
});

app.get('/:slug', (req, res) => {
  Article.findOne({ where: { slug: req.params.slug } })
    .then((article) => {
      if (article != undefined) {
        Category.findAll().then((categories) => {
          res.render('article', { article, categories });
        });
      } else {
        res.redirect('/');
      }
    })
    .catch(() => res.redirect('/'));
});

app.get('/category/:slug', (req, res) => {
  Category.findOne({
    where: { slug: req.params.slug },
    include: [{ model: Article }]
  })
    .then((category) => {
      if (category != undefined) {
        Category.findAll().then((categories) => {
          res.render('index', { articles: category.articles, categories });
        });
      } else {
        res.redirect('/');
      }
    })
    .catch(() => res.redirect('/'));
});

if (!process.env.VERCEL) {
  app.listen(8080, () => console.log('Blog rodando em http://localhost:8080'));
}

module.exports = app;