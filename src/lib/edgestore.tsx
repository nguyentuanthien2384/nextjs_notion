'use client';

import { createEdgeStoreProvider } from '@edgestore/react';
import { createContext, useContext, type ReactNode } from 'react';
import { type EdgeStoreRouter } from '../app/api/edgestore/[...edgestore]/route';

const { EdgeStoreProvider: Provider, useEdgeStore: useClient } =
    createEdgeStoreProvider<EdgeStoreRouter>();

const StorageContext = createContext<ReturnType<typeof useClient>['edgestore'] | null>(null);

function StorageContextProvider({ children }: { children: ReactNode }) {
    const { edgestore } = useClient();

    return <StorageContext.Provider value={edgestore}>{children}</StorageContext.Provider>;
}

export function EdgeStoreProvider({ children, enabled }: { children: ReactNode; enabled: boolean }) {
    if (!enabled) {
        return children;
    }

    return (
        <Provider>
            <StorageContextProvider>{children}</StorageContextProvider>
        </Provider>
    );
}

export function useEdgeStore() {
    return useContext(StorageContext);
}
