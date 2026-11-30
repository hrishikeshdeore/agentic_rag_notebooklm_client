import React, { Suspense } from 'react';
import { SignIn } from "@clerk/nextjs";

function SignInPage() {
    return (
        <div className='flex items-center justify-center min-h-screen bg-gray-50'>
            <Suspense fallback={<div>Loading...</div>}>
                <SignIn />
            </Suspense>
        </div>
    )
}

export default SignInPage;
