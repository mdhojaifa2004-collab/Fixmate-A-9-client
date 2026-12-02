
import { createAuthClient } from "better-auth/react";
import {
  inferAdditionalFields,
  jwtClient,
} from "better-auth/client/plugins";
import type { auth } from "./auth";
import { clearAuthToken } from "./auth-token";

// Client bundle-এ শুধু NEXT_PUBLIC_ prefixed env var পৌঁছায়।
// BETTER_AUTH_URL শুধু server-side, তাই এখানে NEXT_PUBLIC_BETTER_AUTH_URL ব্যবহার হয়।
export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL,
  plugins: [inferAdditionalFields<typeof auth>(), jwtClient()],
  fetchOptions: {
    onSuccess: (context) => {
      // Never reuse a cached JWT across a sign-in, sign-up or sign-out.
      const url = String(context.request.url);

      if (
        url.includes("/sign-in") ||
        url.includes("/sign-up") ||
        url.includes("/sign-out")
      ) {
        clearAuthToken();
      }
    },
  },
});

export const { signIn, signUp, useSession, signOut } = authClient;
