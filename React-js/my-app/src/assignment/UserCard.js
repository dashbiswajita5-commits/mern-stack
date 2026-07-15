import React from 'react'

const UserCard = ({name,age,city}) => {
     const style = {
        card:{
            border:"1px solid #ccc",
            borderRadius:"10px",
            padding:"15px",
            width:"250px",
            margin:"10px",
            backgroundColor:"yellow"
        }
    }
  return (
    <div>
      <h2>user details</h2>
      <p> Name: {name}</p>
      <p>Age: {age}</p>
      <p>City: {city}</p>
    </div>
  )
}
   


export default UserCard
