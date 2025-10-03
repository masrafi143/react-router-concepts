import React, { use, useState } from 'react';
import { Navigate } from 'react-router';

const Users2 = ({users2Promise}) => {
    const users2 = use(users2Promise);
    console.log("suspense data loading: ", users2);
    const [visitHome, setVisitHome] = useState(false);
    if(visitHome){
        return <Navigate to="/"></Navigate>
    }
    return (
        <div>
            <h2>This is users 2</h2>
            <button onClick={()=> setVisitHome(true)} className='btn btn-success'>Visit Home</button>

        </div>
    );
};

export default Users2;