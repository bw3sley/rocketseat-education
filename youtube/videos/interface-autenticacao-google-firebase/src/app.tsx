import { useState } from "react";

import { SignIn } from "./components/sign-in";
import { SignUp } from "./components/sign-up";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Me } from "./components/me";

export function App() {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <div>
        <SignUp />
        <SignIn />
        <Me />
      </div>
    </QueryClientProvider>
  )
}