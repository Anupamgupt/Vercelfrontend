import "./App.css";
import Navbar from "./components/navbar/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AiRecommendation from "./pages/AiRecommendation";
import CreateRfp from "./pages/CreateRfp";
import Vendors from "./pages/Vendors";
import YourRfp from "./pages/YourRfp";
import Dashboard from "./pages/Dashboard";
import { Provider } from "react-redux";
import { store } from "./store/Store";

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<CreateRfp />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/your-rfp/:id" element={<YourRfp />} />
          <Route path="/ai-recommendation/:id" element={<AiRecommendation />} />
          <Route path="/vendors" element={<Vendors />} />
        </Routes>
      </BrowserRouter>
     </Provider>
  );
}

export default App;
