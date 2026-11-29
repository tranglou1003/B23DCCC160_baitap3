import type { Connect, Plugin } from 'vite';
import { mockProducts } from './products';

const DELAY_MS = 800;

/**
 * Middleware giả lập REST API:
 *   GET /api/products         -> 200 + danh sách sản phẩm (trễ 800ms)
 *   GET /api/products?fail=1  -> 500 (để thử trạng thái lỗi)
 */
function productsHandler(): Connect.NextHandleFunction {
  return (req, res, next) => {
    if (!req.url || req.method !== 'GET') return next();
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname !== '/api/products') return next();

    const shouldFail = url.searchParams.get('fail') === '1';
    setTimeout(() => {
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      if (shouldFail) {
        res.statusCode = 500;
        res.end(JSON.stringify({ message: 'Lỗi máy chủ giả lập' }));
        return;
      }
      res.statusCode = 200;
      res.end(JSON.stringify(mockProducts));
    }, DELAY_MS);
  };
}

export function mockApiPlugin(): Plugin {
  return {
    name: 'mock-products-api',
    configureServer(server) {
      server.middlewares.use(productsHandler());
    },
    configurePreviewServer(server) {
      server.middlewares.use(productsHandler());
    },
  };
}
