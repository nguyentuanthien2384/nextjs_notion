import { initEdgeStore } from '@edgestore/server';
import { createEdgeStoreNextHandler } from '@edgestore/server/adapters/next/app';
import { auth } from '@clerk/nextjs/server';
import type { NextRequest } from 'next/server';
import { getWorkspaceUrl, isStorageConfigured } from '@/lib/workspace-config';

const es = initEdgeStore.create();

/**
 * This is the main router for the EdgeStore buckets.
 */
const edgeStoreRouter = es.router({
    publicFiles: es.fileBucket()
        .beforeDelete(({ ctx, fileInfo }) => {
            console.log('beforeDelete', ctx, fileInfo);
            return true; // allow delete
        }),
});

const storageHandler = isStorageConfigured()
    ? createEdgeStoreNextHandler({ router: edgeStoreRouter })
    : undefined;

async function handler(request: NextRequest) {
    if (!storageHandler || !getWorkspaceUrl()) {
        return Response.json({ error: 'File storage is not configured' }, { status: 503 });
    }

    if (request.nextUrl.pathname !== '/api/edgestore/health') {
        const { userId } = await auth();
        if (!userId) {
            return Response.json({ error: 'Sign in to use file storage' }, { status: 401 });
        }
    }

    return storageHandler(request);
}

export { handler as GET, handler as POST };

/**
 * This type is used to create the type-safe client for the frontend.
 */
export type EdgeStoreRouter = typeof edgeStoreRouter;
