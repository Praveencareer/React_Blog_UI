import React from 'react'
import "./App.css"
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Template from './components/Template'
import All from './components/All'
import FullStackDevelopment from './components/FullStackDevelopment'
import DataScience from './components/DataScience'
import CyberSecurity from './components/CyberSecurity'
import AI from './components/AI'
import Blog from './components/Blog'



const App = () => {
  const router = createBrowserRouter([
    {
      path:"/",
      element:<Template/>,
      children:[
        {
          path:"/",
          element:<All/>
        },
        {
          path:"/fullstackdevelopment",
          element:<FullStackDevelopment/>
        },
        {
          path:"/datascience",
          element:<DataScience/>
        },
        {
          path:"/cybersecurity",
          element:<CyberSecurity/>
        },
        {
          path:"/ai",
          element:<AI/>
        }
      ]
    },
    {
      path:"/blog/:id",
      element:<Blog/>
    }
  ])
  return (
    <>
      <RouterProvider router={router}/>
    </>
  )
}

export default App
