import React, { use } from 'react';

const UserDetails2 = ({userPromise}) => {
    const user = use(userPromise);
    console.log("user 2" ,user);
    const {name, username, website, phone} = user;
    return (
        <div>
            <h2>Name: {name}</h2>
            <h2>Username: {username}</h2>
            <h2>Website: {website}</h2>
            <h2>Phone: {phone}</h2>
        </div>
    );
};

export default UserDetails2;