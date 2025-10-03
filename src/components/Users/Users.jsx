import React from 'react';
import { useLoaderData } from 'react-router';
import User from './User';

const Users = () => {
    const users = useLoaderData();
    console.log("loader userLoaderData loading: ", users);
    return (
        <div>
            <h2>This is users section</h2>
            <div className='grid grid-cols-3'>
                {
                    users.map(user => <User key={user.id} user={user}/>)
                }
            </div>
        </div>
    );
};

export default Users;