import React from 'react';
import { AiFillGithub } from 'react-icons/ai';
import { FcGoogle } from 'react-icons/fc';

const SocialLogin = () => {
    return (
        <div>
            <h1 className='font-bold'>Login With</h1>
            <div className='space-y-3 mt-5'>
                <button className='btn btn-outline btn-secondary w-full'><FcGoogle size={20}></FcGoogle> Login With Google</button>
                <button className='btn btn-outline btn-primary w-full'><AiFillGithub size={20} />Login With Github</button>
            </div>
        </div>
    );
};

export default SocialLogin;