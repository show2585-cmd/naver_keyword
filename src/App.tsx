import { BrowserRouter, Routes, Route } from "react-router-dom"
import { Header } from "@/components/Header"
import { Sidebar } from "@/components/Sidebar"
import { ListPage } from "@/pages/ListPage"
import { DetailPage } from "@/pages/DetailPage"

function App() {
  return (
    <BrowserRouter>
      <Header />
      <div className="mx-auto flex max-w-[1400px]">
        <Sidebar />
        <div className="min-w-0 flex-1">
          <Routes>
            <Route path="/" element={<ListPage />} />
            <Route path="/keywords/:slug" element={<DetailPage />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App
