import AnnouncementBar from './AnnouncementBar.jsx';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';

export default function Layout({ children }) {
  return (
    <div className="app-shell">
      <AnnouncementBar />
      <Navbar />
      <main className="app-main app-main--full-width">{children}</main>
      <Footer />
    </div>
  );
}
