import React from 'react'
import { Link } from 'react-router-dom'

 function Success() {
  return (
    <div>
      <h1>form submitted successfully</h1>
      <Link to="/"><button>submitted</button></Link>
    </div>
  )
}
export default Success;