import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import React  from 'react'
function MyApp(){
  return(
    <div>Lorem ipsum dolor sit amet consectetur 
      adipisicing elit. Minus, id magni, similique 
      pariatur assumenda ad quos natus earum nostrum 
      officia eius doloribus voluptate, accusantium nulla
      ducimus nemo aliquam sed aut alias inventore maiores 
      consequatur. Explicabo hic facere maiores cumque 
      quibusdam dolor illum quas laboriosam reiciendis, 
      optio iste dignissimos sed animi?</div>
  )
}

// const ReactElement = {
//     type: 'a',
//     props: {
//         href: 'https://google.com',
//         target: '_blank'
//     },
//     children: 'Click me to visit google'
// }


const anotherElement = (
  <a href="https://google.com" target='_blank'>Vist google</a>
)

const breakline = (<br></br>)
const ReactElement = React.createElement(
  'a',
  {href:"https://google.com",target:"_blank"},
  "click me to visit google",
  breakline,
  anotherElement
)


createRoot(document.getElementById('root')).render(
  
  ReactElement
  
)
