import React, { Suspense, useState } from 'react';
import { Link } from 'react-router';
import UserDetails2 from './UserDetails2';

const User = ({user}) => {
    const {id, name, email} = user;
    const [showDetails, setShowDetails] = useState(false);
    const userPromise = fetch(`https://jsonplaceholder.typicode.com/users/${id}`).then(res => res.json());
    return (
        <div className='border border-amber-300 p-5 text-center'>
            <h3 className='font-bold text-lg'>{name}</h3>
            <h4>{email}</h4>
            <Link to={`/users/${id}`} className='text-purple-600'>View Details</Link>
            <button onClick={() => setShowDetails(!showDetails)} className='btn btn-info text-white'>{showDetails? "Hide details": "Show details here"}</button>
            {
                showDetails && <Suspense fallback={<span>user details loading.....</span>}>
                    <UserDetails2 userPromise={userPromise}/>
                </Suspense>
            }
        </div>
    );
};

export default User;