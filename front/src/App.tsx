import { useState } from 'react'
import {createBrowserRouter, RouterProvider} from "react-router-dom"
import {Toaster} from "sonner"
import Layout from './layout/Layout'
import Homepage from './pages/Homepage'
import PostListPage from './pages/PostListPage'
import RegisterPage from './pages/RegisterPage'
import LoginPage from './pages/LoginPage'
import Write from './pages/Write'
import SinglePostPage from './pages/SinglePostPage'


function App() {

  const router =  createBrowserRouter([
    {
      path: "/",
      element: <Layout/>,
      children: [
        {
          path: "",
          element: <Homepage/>
        },
        {
          path: "posts",
          element: <PostListPage/>
        },
        {
          path: "register",
          element: <RegisterPage/>
        },
        {
          path: "/:slug",
          element: <SinglePostPage/>
        },
        {
          path: "login",
          element: <LoginPage/>
        },
        {
          path: "write",
          element:  <Write/>
        }
      ]
    }
  ])

  return (
    <>
      <RouterProvider router={router}/>
      <Toaster  richColors  position="top-right"/>
    </>
  )
}

export default App
