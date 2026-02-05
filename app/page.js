import { auth0 } from "./lib/auth0";

export default async function Home() {
  // Check if user is authenticated
  const session = await auth0.getSession();

  if (!session) {
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold mb-4">Welcome</h1>
        {/* Redirects to Auth0 to sign up */}
        <a 
          href="/auth/login?screen_hint=signup"
          className="inline-block bg-white text-black px-4 py-2 rounded mr-2"
        >
          Signup
        </a>
        {/* Redirects to Auth0 to log in */}
        <a 
          href="/auth/login"
          className="inline-block bg-blue-200 text-black px-4 py-2 rounded"
        >
          Login
        </a>
      </div>
    );
  }

  return (
    <div className="p-8">
      <p className="mb-4">Logged in as {session.user.email}</p>

      {/* Display user info (name, email, etc.) */}
      <h1 className="text-2xl font-bold mb-4">User Profile</h1>
      <pre className="bg-gray-100 p-4 rounded overflow-auto">
        {JSON.stringify(session.user, null, 2)}
      </pre>

      {/* Ends the session and redirects to Auth0 to log out */}
      <a 
        href="/auth/logout"
        className="inline-block bg-red-500 text-white px-4 py-2 rounded mt-4"
      >
        Logout
      </a>
    </div>
  );
}
