import React from 'react'

const Register = () => {
    function handleRegister(e){
        e.preventDefault();//it handles the auto reload case
        console.log("hello world")
    }
    let age =16
    let email = "biswajita@18gmail.com"
  return (

    <form>
        {age > 18 && email == "biswajita@18gmail.com" ? (
            <div>
                <input type='email' placeholder='Enter Email'></input>
      <button onClick={handleRegister}>Submit</button>
            </div>
        ):(
            <p> you are a small kid, comeback when you are 18</p>

        )}
      
    </form>
  )
}

export default Register
