import Navbar from "./components/nav/Navbar"
import Footer from "./components/footer/Footer"
import { BrowserRouter as Router,Routes ,Route} from "react-router-dom"
import Home from "./pages/home/home"
import Programs from "./pages/home/programs/Programs"
import EnrollPrograms from "./pages/enroll/EnrollPrograms"
function App() {
  return (
    <>
      <Router>
        <main className="w-full bg-neutral-50 flex min-h-screen flex-col text-neutral-500">
          {/* Navbar section */}
          <Navbar />

          {/* Routes */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/programs" element={<Programs/>}/>
            <Route path="/programs/enroll-programs-title" element={<EnrollPrograms/>}/>
          </Routes>

          {/* Footer Section */}
          <Footer />
        </main>
      </Router>
    </>
  )
}

export default App
