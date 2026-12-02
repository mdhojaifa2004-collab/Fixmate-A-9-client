import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins/jwt";

// Issuer and audience must match exactly on the Express verifier.
const AUTH_URL = process.env.BETTER_AUTH_URL?.trim().replace(/\/+$/, "");

// MongoDB connection .env থেকে আসবে — কোনো credential সোর্সে হার্ডকোড করা হয় না।
const MONGO_URL = process.env.BETTER_AUTH_DB_URL;

if (!MONGO_URL) {
  throw new Error("BETTER_AUTH_DB_URL is not set in .env");
}

const client = new MongoClient(MONGO_URL);

// DB name শুধু .env থেকে নিতে হবে — কোনো fallback নেই, ভুল নাম যেন না যায়
const DB_NAME = process.env.BETTER_AUTH_DB_NAME;

if (!DB_NAME) {
  throw new Error("BETTER_AUTH_DB_NAME is not set in .env");
}

const db = client.db(DB_NAME);
console.log("Better Auth Database:", db.databaseName);

// Google login শুধু env credentials থাকলেই enabled হবে
const socialProviders =
  process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
    ? {
        google: {
          clientId: process.env.GOOGLE_CLIENT_ID,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        },
      }
    : {};

export const auth = betterAuth({
  baseURL: AUTH_URL as string,
  emailAndPassword: {
    enabled: true,
  },
    plugins: [
    jwt({
      jwt: {
        issuer: AUTH_URL,
        audience: AUTH_URL,
        expirationTime: "15m",
        // Explicit `sub` claim: the trusted Better Auth user id.
        getSubject: ({ user }) => user.id,
        // Only non-sensitive identity claims; role comes from the trusted
        // signup transform above, never from raw signup input.
        definePayload: ({ user }) => ({
          email: user.email,
          name: user.name,
          role: user.role,
        }),
      },
    }),
  ],  

  socialProviders,
  plugins: [
    jwt({
      jwt: {
        issuer: AUTH_URL,
        audience: AUTH_URL,
        expirationTime: "15m",
        // Explicit `sub` claim: the trusted Better Auth user id.
        getSubject: ({ user }) => user.id,
        // Only non-sensitive identity claims; role comes from the trusted
        // signup transform above, never from raw signup input.
        definePayload: ({ user }) => ({
          email: user.email,
          name: user.name,
          role: user.role,
        }),
      },
    }),
  ],
  user: {
    additionalFields: {
      // Public signup may choose customer or technician only.
      // "admin" is coerced to "customer" here and must be assigned manually in the DB.
      role: {
        type: "string",
        required: false,
        defaultValue: "customer",
        input: true,
        transform: {
          input: (value) =>
            value === "technician" ? "technician" : "customer",
        },
      },
    },
  },
  database: mongodbAdapter(db, {client}),
});
