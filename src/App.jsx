// eslint-disable-next-line no-unused-vars
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Navigate } from "react-router-dom";
import { lazy, Suspense } from "react";
import { CitiesProvider  } from "./Contexts/CitiesContext";

import CityList from "./components/CityList";
import CountryList from "./components/CountryList";
import City from "./components/City";
import Form from "./components/Form";
import { FakeAuthProvider } from "./Contexts/FakeAuthentication";
import SpinnerFullPage from "./components/SpinnerFullPage";

// import Product from "./pages/Product";
// import Homepage from "./pages/Homepage";
// import Pricing from "./pages/Pricing";
// import PageNotFound from "./pages/PageNotFound";
// import AppLayout from "./pages/AppLayout";
// import Login from "./pages/Login";
// import ProtectedRoute from "./pages/ProtectedRoute";

const Homepage=lazy(()=>import("./pages/Homepage"));
const Product=lazy(()=>import("./pages/Product"));
const Pricing=lazy(()=>import("./pages/Pricing"));
const PageNotFound=lazy(()=>import("./pages/PageNotFound"));
const AppLayout=lazy(()=>import("./pages/AppLayout"));
const Login=lazy(()=>import("./pages/Login"));
const ProtectedRoute=lazy(()=>import("./pages/ProtectedRoute"));

// dist/index.html                   0.45 kB │ gzip:   0.29 kB
// dist/assets/index-e37895b6.css   30.35 kB │ gzip:   5.08 kB
// dist/assets/index-bfab6e17.js   553.42 kB │ gzip: 161.51 kB


const App = () => {
  return (
    <FakeAuthProvider>

    <CitiesProvider>
      <BrowserRouter>
      <Suspense fallback={<SpinnerFullPage/>}>
        <Routes>
          <Route path="/products" element={<Product />} />
          <Route path="/" element={<Homepage />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/app" element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
           <Route path="form" element={<Form/>} />
            <Route path="cities/:id" element={<City/>} />
            <Route index element={<Navigate replace to="cities"/>}/>
          
            <Route path="cities" element={<CityList  />} />
            <Route path="countries" element={<CountryList  />} />
            
          </Route>

          <Route path="/login" element={<Login />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
        </Suspense>
      </BrowserRouter>
    </CitiesProvider>
    </FakeAuthProvider>
  );
};

export default App;
