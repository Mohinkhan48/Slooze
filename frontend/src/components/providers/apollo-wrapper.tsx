"use client";

import { HttpLink } from "@apollo/client";
import {
    ApolloNextAppProvider,
    NextSSRInMemoryCache,
    NextSSRApolloClient,
} from "@apollo/experimental-nextjs-app-support/ssr";

function makeClient() {
    const userString = typeof window !== "undefined" ? localStorage.getItem("user") : null;
    const user = userString ? JSON.parse(userString) : null;

    const httpLink = new HttpLink({
        uri: "http://localhost:4000/graphql",
        headers: {
            "x-user-id": user?.id ? String(user.id) : "",
        },
    });

    return new NextSSRApolloClient({
        cache: new NextSSRInMemoryCache(),
        link: httpLink,
    });
}

export function ApolloWrapper({ children }: React.PropsWithChildren) {
    return (
        <ApolloNextAppProvider makeClient={makeClient}>
            {children}
        </ApolloNextAppProvider>
    );
}
