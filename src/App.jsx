import Navbar from "./Components/Navbar"
import Footer from "./Components/Footer"
import Card from "./Components/Card"

function App() {


  return (
    <>
      <Navbar />
      <div>hii this is vishal</div>

      <main>
        This is my sites main content
      </main>

      <div className="cards">
        <Card title = "card 1" description = "card 1 desc" />
        <Card title = "card 2" description = "card 2 desc" />
        <Card title = "card 3" description = "card 3 desc" />
        <Card title = "card 4" description = "card 4 desc" />
         <Card title = "card 5" description = "card 5 desc" />
        
      </div>



      <Footer />
    </>
  )
}

export default App
