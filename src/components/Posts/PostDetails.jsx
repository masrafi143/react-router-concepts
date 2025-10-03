import React from 'react';
import { useLoaderData, useNavigate } from 'react-router';

const PostDetails = () => {
    const post = useLoaderData();
    console.log(post);
    const {title, body} = post;
    const navigate = useNavigate();
    return (
        <div className='border border-green-500'>
            <h2>{title}</h2>
            <h2>{body}</h2>
            <button onClick={() => navigate(-1)} className="btn btn-warning">Go back</button>
        </div>
    );
};

export default PostDetails;