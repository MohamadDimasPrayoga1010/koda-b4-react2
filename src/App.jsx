import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HomePage from "./pages/HomePage";
import DetailCharacterPage from "./pages/DetailCharacterPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />
  },
  {
    path:"/character/:id",
    element: <DetailCharacterPage />
  }
])

function App(){
  return(
    <RouterProvider router={router} />
  )
}

export default App;