import Sidebar from "./components/Sidebar"
import Header from "./components/Header"
import Home from "./pages/Home"

export default function App() {
  return (
    <div className="flex h-screen bg-spotify-black text-white">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Header />
        <Home />
      </div>
    </div>
  )
}
