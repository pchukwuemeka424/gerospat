import { Router } from 'express';

export const indexRouter = Router();

indexRouter.get('/', (_req, res) => {
  res.render('pages/index', { title: 'Home', page: 'home' });
});

indexRouter.get('/about', (_req, res) => {
  res.render('pages/about', { title: 'About', page: 'about' });
});

indexRouter.get('/services', (_req, res) => {
  res.render('pages/services', { title: 'Services', page: 'services' });
});

indexRouter.get('/contact', (req, res) => {
  const sent = req.query.sent === '1';
  res.render('pages/contact', { title: 'Contact', page: 'contact', sent });
});

indexRouter.post('/contact', (_req, res) => {
  // TODO: wire to email or CRM; for now redirect with success
  res.redirect('/contact?sent=1');
});

indexRouter.get('/insights', (_req, res) => {
  res.render('pages/insights', { title: 'Insights', page: 'insights' });
});
