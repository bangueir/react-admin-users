import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { HomeApp } from './Components/HomeApp'
import { UserListApp } from './Components/UserListApp'
import { LoginApp } from './Components/LoginApp'
import { NotFoundPage } from './components/NotFoundPage'
import { AdminUserApp } from './Components/AdminUserApp'
import { ValidationForm2 } from './components/ValidationForm2'

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <HomeApp></HomeApp>

    },
    {
      path: "/users",
      element: <UserListApp></UserListApp>

    },
    {
      path: "/user/edit/:id",
      element: <AdminUserApp></AdminUserApp>

    },
    {
      path: "/user/add/",
      element: <AdminUserApp></AdminUserApp>

    },
    {
      path: "/login",
      element: <LoginApp></LoginApp>

    },
    {
      path: "*",
      element: <NotFoundPage></NotFoundPage>
    }

  ]
)
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} ></RouterProvider>
  </StrictMode>,
)
