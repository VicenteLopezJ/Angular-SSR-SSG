import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import { join } from 'node:path';

const app = express();
const angularApp = new AngularNodeAppEngine();

// 📂 Carpeta de distribución del navegador (dist/mi-negocio/browser)
const browserDistFolder = join(import.meta.dirname, '../browser');

/**
 * Opcional: Aquí puedes definir endpoints API si lo necesitas.
 * Ejemplo:
 * app.get('/api/hello', (req, res) => {
 *   res.json({ message: 'Hola desde Express con Angular SSR 🚀' });
 * });
 */

/**
 * Servir archivos estáticos desde /browser
 */
app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

/**
 * Manejar todas las demás rutas con Angular SSR
 */
app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) =>
      response ? writeResponseToNodeResponse(response, res) : next(),
    )
    .catch(next);
});

/**
 * Iniciar el servidor en modo standalone
 */
if (isMainModule(import.meta.url)) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, () => {
    console.log(`✅ Server is running on http://localhost:${port}`);
  });
}

/**
 * Exportar el request handler para Angular CLI o Firebase Functions
 */
export const reqHandler = createNodeRequestHandler(app);
