import React from 'react';
import { useLoaderData, useParams } from 'react-router';

const UserDetails = () => {
    const user = useLoaderData();
    const {name, username, email, phone}= user;
    console.log(user);

    const params = useParams();
    console.log(params.userId);
    return (
        <div className='border border-red-600 p-5'>
            <h1 className='font-bold text-lg'>User Details section</h1>
            <h3>Name: {name}</h3>
            <p>Username: {username}</p>
            <h4>Email: {email}</h4>
            <p>Phone: {phone}</p>
        </div>
    );
};

export default UserDetails;