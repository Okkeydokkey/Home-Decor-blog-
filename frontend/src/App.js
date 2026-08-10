import Navbar from './components/Navbar';
import './App.css';
import { useLocation } from 'react-router-dom';
import Home from './screens/Home/Home';
import About from './screens/About/componets/About';
import Rooms from './screens/Room/Rooms';
import Blog from "./screens/Blog/Blog";
import StaticBlogPost from "./screens/StaticBlogPost";
import BlogPost from "./screens/Blog/BlogPost";
import Spaces from './screens/Spaces/Spaces';
import Shop from './screens/Shop/Shop';
import ProductDetail from './screens/Shop/ProductDetail';
import Cart from './screens/Shop/Cart';
import { CartProvider } from './context/CartContext';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import AdminLogin from './screens/Admin/AdminLogin';
import AdminSignup from './screens/Admin/AdminSignup';
import RequireAdminAuth from './screens/Admin/RequireAdminAuth';
import AdminLayout from './screens/Admin/AdminLayout';
import AdminHome from './screens/Admin/AdminHome';
import AdminManageBlogs from './screens/Admin/AdminManageBlogs';
import AdminEditBlog from './screens/Admin/AdminEditBlog';
import AdminManageProducts from './screens/Admin/AdminManageProducts';
import AdminEditProduct from './screens/Admin/AdminEditProduct';
import AdminAddBlog from './screens/Admin/AdminAddBlog';
import AdminAddProduct from './screens/Admin/AdminAddProduct';
import Checkout from './screens/Shop/Checkout';
import OrderConfirmation from './screens/Shop/OrderConfirmation';
import AdminOrders from './screens/Admin/AdminOrders';
import AdminCategories from './screens/Admin/AdminCategories';
import AdminProfileSettings from './screens/Admin/AdminProfileSettings';

import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap/dist/js/bootstrap.js';
import Footer from './components/Footer';

// Navbar/Footer sirf non-admin pages pe dikhayega
function Layout({ children }) {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <>
      {!isAdminRoute && <Navbar />}
      {children}
      {!isAdminRoute && <Footer />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Layout>
            <Routes>
              <Route path="/" element={<Home/>}/>
              <Route path="/about" element={<About/>}/>
              <Route path="/rooms" element={<Rooms/>}/>
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/spaces" element={<Spaces />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/shop/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/static-blog/:slug" element={<StaticBlogPost />} />
              <Route path="/order-confirmation" element={<OrderConfirmation />} />

              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin/signup" element={<AdminSignup />} />
              
              <Route path="/admin" element={<RequireAdminAuth />}>
                <Route element={<AdminLayout />}>
                  <Route index element={<AdminHome />} />
                  <Route path="add-blog" element={<AdminAddBlog />} />
                  <Route path="add-product" element={<AdminAddProduct />} />
                  <Route path="orders" element={<AdminOrders />} />
                  <Route path="manage-blogs" element={<AdminManageBlogs />} />
                  <Route path="edit-blog/:slug" element={<AdminEditBlog />} />
                  <Route path="manage-products" element={<AdminManageProducts />} />
                  <Route path="edit-product/:id" element={<AdminEditProduct />} />
                  <Route path="categories" element={<AdminCategories />} />
                  <Route path="profile" element={<AdminProfileSettings />} />
                </Route>
              </Route>
            </Routes>
          </Layout>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;