import Authenticated from "./authenticated/page";
import Unauthenticated from "./unauthenticated/page";
import { isAuthenticated } from "@/auth/main";
import SignIn from "@/auth/signin";
import SignOut from "@/auth/signout";

export default function Home() {
  console.log(isAuthenticated);
  return (
<>
<div>
  {isAuthenticated() ? <SignOut /> : <SignIn />}
{isAuthenticated() ? <Authenticated /> : <Unauthenticated />}
  </div>
</>
  );
}
