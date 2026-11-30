import React, { Suspense } from 'react';
import { SignUp } from "@clerk/nextjs";

function SignUpPage() {
    return (
        <div className='flex items-center justify-center min-h-screen bg-gray-50'>
            <Suspense fallback={<div>Loading...</div>}>
                <SignUp />
            </Suspense>
        </div>
    )
}

export default SignUpPage;
