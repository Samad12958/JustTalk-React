import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Navbar/Footer";
import AppRoutes from "./routes/AppRoutes";
import { RegionProvider } from "./context/RegionContext";


export default function App() {
  return (
    <RegionProvider>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <AppRoutes />
        </main>
        <Footer />
      </div>
    </RegionProvider>
  );
}


