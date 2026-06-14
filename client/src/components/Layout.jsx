import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

const Layout = () => {
  return (
    <div className="min-h-screen app-bg antialiased">
      <div className="app-overlay" />
      <Navbar />
      <main className="relative z-10 py-8 px-4 mx-auto max-w-7xl animate-fadeIn">
        <div className="container mx-auto">
          <Outlet />
        </div>
      </main>
      <footer className="relative z-10 bg-white/80 backdrop-blur-sm border-t border-gray-200 py-6 mt-12">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <p>&copy; {new Date().getFullYear()} SHAPTS. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;