
import { createAuthClient } from "better-auth/react";

// Client bundle-এ শুধু NEXT_PUBLIC_ prefixed env var পৌঁছায়।
// BETTER_AUTH_URL শুধু server-side, তাই এখানে NEXT_PUBLIC_BETTER_AUTH_URL ব্যবহার হয়।
export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL,
});

export const { signIn, signUp, useSession, signOut } = authClient;
