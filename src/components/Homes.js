import React from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
 function Homes() {
    const myfunc=useNavigate();
    function handle(){
        myfuncationNavigate("/Success")
    }
  return (
    <div>
      <h1>Am form Home page</h1>
      <form>
        <label>name</label>
        <input type="text"/>
        <button>Submit</button>
      </form>
    </div>
  )
}
export default Homes