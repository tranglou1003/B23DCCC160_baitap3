# BT3 – Module giỏ hàng với Redux Toolkit + TypeScript

Bài tập về nhà Buổi 3 – Lập trình Web nâng cao.

## Chạy dự án

```bash
npm install
npm run dev        # mở http://localhost:5173
npm run build      # kiểm tra kiểu TypeScript + build
```

API giả lập chạy sẵn trong dev server của Vite (file `mock/mockApiPlugin.ts`):

| Endpoint | Kết quả |
| --- | --- |
| `GET /api/products` | 200 + danh sách 8 sản phẩm (trễ 0,8 giây để thấy trạng thái loading) |
| `GET /api/products?fail=1` | 500, dùng để thử trạng thái lỗi |

## Giao diện và các nút bấm

Trang gồm 3 phần, mỗi phần ứng với một yêu cầu của đề:

| Phần | Nút bấm | Action trong Redux DevTools |
| --- | --- | --- |
| 1. Danh sách sản phẩm (createAsyncThunk) | **Tải sản phẩm** | `products/fetchAll/pending` → `fulfilled` |
| | **Thử lỗi API** | `products/fetchAll/pending` → `rejected` |
| | **Thêm vào giỏ** (trên mỗi sản phẩm) | `cart/addItem` |
| 2. Giỏ hàng (cartSlice) | **−** / **+** / nhập số | `cart/updateQuantity` |
| | **Xoá** | `cart/removeItem` |
| | **Xoá tất cả** | `cart/clearCart` |
| 3. Danh sách sản phẩm (RTK Query) | **Tải lại (refetch)** | `productsApi/executeQuery/pending` → `fulfilled` |
| | **Thử lỗi API** | `productsApi/executeQuery/pending` → `rejected` |

Dòng "Trạng thái" ở phần 1 và phần 3 hiển thị `idle` / `loading` / `succeeded` / `failed`.

Lưu ý: phần 1 lưu dữ liệu trong `state.products`, phần 3 lưu trong cache riêng `state.productsApi`, nên hai phần độc lập với nhau. Phần nào lỗi thì bấm nút tải lại của chính phần đó.

## Cấu trúc thư mục (feature-based)

```
mock/
  mockApiPlugin.ts        // API giả lập /api/products
  products.ts             // dữ liệu sản phẩm
public/images/products/   // ảnh sản phẩm
src/
  app/
    store.ts              // configureStore + RootState + AppDispatch
    hooks.ts              // useAppDispatch / useAppSelector
    loggerMiddleware.ts   // middleware ghi log action của giỏ hàng
  features/
    cart/
      types.ts            // CartItem, CartState
      cartSlice.ts        // addItem, removeItem, updateQuantity, clearCart + selectors
      CartSummary.tsx     // phần 2: bảng giỏ hàng + tổng tiền
      CartItemRow.tsx     // 1 dòng trong giỏ
    products/
      types.ts            // Product, ProductsState
      productsSlice.ts    // createAsyncThunk fetchProducts + extraReducers
      productsApi.ts      // RTK Query: createApi + useGetProductsQuery
      ProductList.tsx     // phần 1
      ProductCard.tsx     // 1 thẻ sản phẩm
      ProductTable.tsx    // phần 3
  shared/formatCurrency.ts
  App.tsx, main.tsx
```

## Đối chiếu tiêu chí đánh giá

| Tiêu chí | Cách làm |
| --- | --- |
| Store cấu hình bằng `configureStore`, xuất `RootState` và `AppDispatch` | `src/app/store.ts` |
| `createAsyncThunk` (hoặc RTK Query) xử lý loading / thành công / lỗi | `productsSlice.ts` xử lý `pending` / `fulfilled` / `rejected`; có thêm RTK Query ở `productsApi.ts` |
| Đúng cấu trúc feature-based, không dùng `any` | Bật `strict` trong tsconfig; dữ liệu JSON được kiểm tra bằng hàm `isProductList` |
| Component chỉ dùng typed hooks | Tất cả component dùng `useAppSelector` / `useAppDispatch` từ `app/hooks.ts` |
| Redux DevTools hiển thị lịch sử action | `configureStore` tự bật DevTools |

## Ghi chú

- Thêm sản phẩm đã có trong giỏ thì tăng số lượng, không vượt quá số lượng trong kho.
- Giảm số lượng về 0 thì sản phẩm bị xoá khỏi giỏ.
- Tổng số lượng và tổng tiền được tính bằng selector (`createSelector`).
- Ảnh sản phẩm lấy từ dummyjson.com.
