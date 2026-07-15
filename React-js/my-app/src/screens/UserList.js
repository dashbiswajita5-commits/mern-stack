import React from 'react'

const UserList = () => {
    let data = [
        {
            name: "tanish",
            email: "tanish@gmail.com",
            rollno: 12
        },
        {
            name: "rakesh",
            email: "rakesh@gmail.com",
            rollno: 15

        }, {
            name: "biswa",
            email: "biswa@gmail.com",
            rollno: 18
        }
    ]
    return (
        <div>
            {data.map(({ name, email, rollno }) => {
                return (
                    <div>
                        <h1>{name}</h1>
                        <p>{email}</p>
                        <p>{rollno}</p>
                    </div>
                )
            })}
        </div>
    )
}

export default UserList
