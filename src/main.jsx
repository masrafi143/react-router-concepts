import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './components/Root/Root.jsx';
import Header from './components/Header.jsx';
import About from './components/About.jsx';
import Home from './components/Home.jsx';
import Users from './components/Users/Users.jsx';
import Users2 from './components/Users/Users2.jsx';
import UserDetails from './components/Users/UserDetails.jsx';
import Posts from './components/Posts/Posts.jsx';
import PostDetails from './components/Posts/PostDetails.jsx';

const users2Promise = fetch('https://jsonplaceholder.typicode.com/users').then(res => res.json());

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {index: true, Component: Home},
      {path: "about", Component: About},
      {
        path: "users",
        loader: () => fetch('https://jsonplaceholder.typicode.com/users'), 
        Component: Users
      },
      {
        path: "users/:userId",
        loader: ({params}) => fetch(`https://jsonplaceholder.typicode.com/users/${params.userId}`),
        Component: UserDetails
      },
      {
        path: "posts",
        loader: ()=> fetch('https://jsonplaceholder.typicode.com/posts'),
        Component: Posts
      },
      {
        path: "posts/:postId",
        loader: ({params}) => fetch(`https://jsonplaceholder.typicode.com/posts/${params.postId}`),
        Component: PostDetails
      },
      {
        path: "users2",
        element: 
        <Suspense fallback={<span>loading...</span>}>
          <Users2 users2Promise={users2Promise}/>
        </Suspense>
      },
    ]
  },
  {
    path: "*", 
    element:
    <span>404: not found.....</span>
  }

])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <RouterProvider router={router} />
  </StrictMode>,
)
