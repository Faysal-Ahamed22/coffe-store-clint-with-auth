import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import AddCofee from './Components/AddCofee.jsx'
import UpdateCofee from './Components/UpdateCofee.jsx'
import MainLayout from './Components/MainLayout.jsx'
import Signin from './Components/Signin.jsx'
import Signup from './Components/Signup.jsx'
import AuthProvider from './authprovider/AuthProvider.jsx'
import Users from './Components/Users.jsx'
import PrivateRoute from './Components/PrivateRoute.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <App />,
        loader: () => fetch('http://localhost:5000/coffe'),
      },
      {
        path: 'addCoffee',
        element: <PrivateRoute><AddCofee /></PrivateRoute>,
      },
      {
        path: 'Addcoffe',
        element: <Navigate to="/addCoffee" replace />,
      },
      {
        path: 'updateCoffee/:id',
        element: <PrivateRoute><UpdateCofee /></PrivateRoute>,
        loader: ({ params }) => fetch(`http://localhost:5000/coffe/${params.id}`),
      },
      {
        path: 'updateCofee/:id',
        element: <PrivateRoute><UpdateCofee /></PrivateRoute>,
        loader: ({ params }) => fetch(`http://localhost:5000/coffe/${params.id}`),
      },
      {
        path:'signin',
        element:<Signin></Signin>,
      },
      {
        path:'signup',
        element:<Signup></Signup>,
      },
      {
        path:'users',
        element:<PrivateRoute><Users></Users></PrivateRoute>,
         loader: () => fetch('http://localhost:5000/user'),

      }
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <AuthProvider>
     <RouterProvider router={router}>

    </RouterProvider>
   </AuthProvider>
  </StrictMode>,
)
