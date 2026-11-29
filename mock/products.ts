// Dữ liệu sản phẩm giả lập (phía "server")
// Ảnh lấy từ dummyjson.com, lưu trong public/images/products
export interface MockProduct {
  id: number;
  title: string;
  price: number;
  category: string;
  image: string;
  stock: number;
}

export const mockProducts: MockProduct[] = [
  { id: 1, title: 'Apple AirPods', price: 3290000, category: 'Tai nghe', image: '/images/products/airpods.webp', stock: 10 },
  { id: 2, title: 'AirPods Max Silver', price: 12990000, category: 'Tai nghe', image: '/images/products/airpods-max.webp', stock: 3 },
  { id: 3, title: 'Beats Flex Wireless', price: 1490000, category: 'Tai nghe', image: '/images/products/beats-flex.webp', stock: 12 },
  { id: 4, title: 'Apple Watch Series 4', price: 5990000, category: 'Đồng hồ', image: '/images/products/apple-watch.webp', stock: 4 },
  { id: 5, title: 'HomePod mini', price: 2490000, category: 'Loa', image: '/images/products/homepod-mini.webp', stock: 6 },
  { id: 6, title: 'Amazon Echo Plus', price: 1890000, category: 'Loa', image: '/images/products/echo-plus.webp', stock: 8 },
  { id: 7, title: 'Pin sạc MagSafe', price: 1990000, category: 'Phụ kiện', image: '/images/products/magsafe-battery.webp', stock: 15 },
  { id: 8, title: 'MacBook Pro 14 inch', price: 45990000, category: 'Laptop', image: '/images/products/macbook-pro-14.webp', stock: 2 },
];
