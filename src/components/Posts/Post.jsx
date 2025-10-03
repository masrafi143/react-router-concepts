import React from 'react';
import { Link, useNavigate } from 'react-router';

const Post = ({post}) => {
    const navigate = useNavigate();
    const handleDetails = () => {
        navigate(`/posts/${id}`);
    }

    const {id, title} = post;
    return (
        <div className='border border-red-600 p-5'>
            <h2>{title}</h2>
            <Link to={`/posts/${id}`}>
                <button className='btn btn-primary'>Post Details</button>
            </Link>
            <button onClick={handleDetails} className='btn btn-secondary'>Details of {id}</button>
        </div>
    );
};

export default Post;