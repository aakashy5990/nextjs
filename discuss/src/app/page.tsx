import { Button } from "@/components/ui/button";
import { signIn } from "./actions/sign-in";
import { signOut } from "./actions/sign-out";
import { auth } from "@/auth";

export default async function Home() {
  const session = await auth();

  return (
    <div>
      <h1>Home Page</h1>
      <form action={signIn}>
        <Button type="submit">Signin</Button>
      </form>
      <form action={signOut}>
        <Button type="submit">Signout</Button>
      </form>
      {
        session?.user && <div>
          {/* <p>Logged in as {JSON.stringify(session.user)}</p> */}
          <div className="mt-4 p-4 bg-gray-50 rounded-md">
            <p className="font-medium mb-2">Logged in as:</p>
            <pre className="text-sm bg-white p-3 rounded border overflow-auto">
              {JSON.stringify(session.user, null, 2)}
            </pre>
          </div>
        </div>
      }
    </div>
  );
}
