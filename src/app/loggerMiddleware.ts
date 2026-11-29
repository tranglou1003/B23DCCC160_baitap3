import { isAction } from '@reduxjs/toolkit';
import type { Middleware } from '@reduxjs/toolkit';

/**
 * Middleware tuỳ chỉnh: ghi log các action của giỏ hàng (chỉ khi chạy dev).
 * Nằm giữa dispatch(action) và reducer.
 */
export const loggerMiddleware: Middleware = (storeApi) => (next) => (action) => {
  if (!import.meta.env.DEV || !isAction(action) || !action.type.startsWith('cart/')) {
    return next(action);
  }
  console.groupCollapsed(`[cart] ${action.type}`);
  console.log('state trước:', storeApi.getState());
  const result = next(action);
  console.log('state sau:', storeApi.getState());
  console.groupEnd();
  return result;
};
