import React from 'react';
import Header from '../Header';
import { Outlet, useNavigation } from 'react-router';
import Footer from '../Footer';

const Root = () => {
    const navigation = useNavigation();
    const isNevigating = Boolean(navigation.location);
    return (
        <div className='w-10/12 mx-auto'>
            <Header/>
            <aside className='flex border gap-5 items-center'>
            <div>
                <p>para -1</p>
                <p>para -2</p>
                <p>para -3</p>
                <p>para -4</p>
                <p>para -5</p>
            </div>
            {isNevigating && <span>navigation loading....</span>}
            <Outlet></Outlet>
            </aside>
            <Footer/>
        </div>
    );
};

export default Root;