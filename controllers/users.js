const User = require('../models/user');
const validator = require('validator');


module.exports.renderRegister = (req, res) => {
  res.render('users/register');
};


module.exports.register = async (req, res, next) => {
  try {
    const { email, username, password } = req.body;

    if (!email || email.trim() === '') {
      req.flash('error', 'Email is mandatory.');
      return res.redirect('/register');
    }

    if (!validator.isEmail(email)) {
      req.flash('error', 'The email format is incorrect. example: user@gmail.com');
      return res.redirect('/register');
    }

    const normalizedEmail = validator.normalizeEmail(email);
    const user = new User({ email: normalizedEmail, username });
    const registeredUser = await User.register(user, password);

    req.login(registeredUser, (err) => {
      if (err) return next(err);
      req.flash('success', 'Welcome to Campfiy');
      res.redirect('/campgrounds');
    });

  } catch (e) {
    req.flash('error', e.message);
    res.redirect('/register');
  }
};


module.exports.renderLogin = (req, res) => {
  res.render('users/login');
};


module.exports.Login = (req, res) => {
  req.flash('success', 'welcome back!');
  const redirectUrl = req.session.returnTo || '/campgrounds';
  delete req.session.returnTo;
  res.redirect(redirectUrl);
};


module.exports.Logout = (req, res, next) => {
  req.logout((err) => {          
    if (err) return next(err);   
    req.flash('success', 'Goodbye');
    res.redirect('/campgrounds');
  });
};
