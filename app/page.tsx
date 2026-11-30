import { Suspense } from 'react'
import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'

async function AuthRedirect() {
  const { userId } = await auth()
  if (userId) {
    redirect("/projects")
  } else {
    redirect("/sign-in")
  }
}

function Homepage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AuthRedirect />
    </Suspense>
  )
}

export default Homepage
