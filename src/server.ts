import path from 'path';
import express, { Express } from 'express';

const app: Express = express();
const PORT = process.env.PORT ?? 3001;

app.set('view engine', 'ejs');
app.set('views', path.join(process.cwd(), 'views'));

app.use(express.static(path.join(process.cwd(), 'public')));
app.use(express.urlencoded({ extended: true }));

import { indexRouter } from './routes';
app.use('/', indexRouter);

app.listen(PORT, () => {
  console.log(`Destech Innovation Ltd site running at http://localhost:${PORT}`);
});
