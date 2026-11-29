const express = require('express');
const router = express.Router();
const User = require('./user');
const bcrypt = require('bcryptjs');
const adminAuth = require('../middlewares/adminAuth');

router.get('/admin/users',adminAuth, (req, res) => {
  User.findAll().then((users) => {
    res.render('admin/users/index', {users: users})
  });   
});

router.get('/admin/users/create',adminAuth, (req, res) => {
  res.render('admin/users/create');
})

router.post('/users/create', adminAuth, (req, res) => {
  const email = req.body.email;
  const password = req.body.password;
 
  User.findOne({
    where: {
      email: email
    }
  })
  .then((user) => {
    if (user == undefined) {
      const salt = bcrypt.genSaltSync(10);
      const hash = bcrypt.hashSync(password, salt);

      User.create({
        email: email,
        password: hash
      })
      .then(() => res.redirect('/'))
      .catch((err) => res.redirect('/'))
    } else {
      res.redirect('/admin/users/create');
    }
  });
});

router.get('/login',(req, res) => {
  res.render('admin/users/login')
})

router.post('/authenticate', (req, res) => {
  const email = req.body.email;
  const password = req.body.password;

  User.findOne({
    where: {
      email: email
    }
  })
  .then((user) => {
    if (user != undefined) {
      const correct = bcrypt.compareSync(password, user.password);
      if (correct) {
        req.session.user = {
          id: user.id,
          email: user.email
        };

        // espera a sessão ser gravada no banco antes de redirecionar
        req.session.save((err) => {
          if (err) {
            console.error(err);
            return res.redirect('/login');
          }
          res.redirect('/admin/articles');
        });
      } else {
        res.redirect('/login');
      }
    } else {
      res.redirect('/login');
    }
  })
  .catch((err) => {
    console.error(err);
    res.redirect('/login');
  });
});

router.get('/logout', (req, res) => {
  req.session.destroy(() => {
    res.redirect('/');
  });
});

module.exports = router;