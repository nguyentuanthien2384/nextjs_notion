import { Id } from "./_generated/dataModel";
import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
export const create = mutation({
  args: {
    title: v.string(),
    parentDocument: v.optional(v.id("documents")),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Unauthorized");
    }
    const userId = identity.subject;

    if (args.parentDocument) {
      const parent = await ctx.db.get(args.parentDocument);
      if (!parent || parent.userId !== userId || parent.isArchived) {
        throw new Error("Parent document is unavailable");
      }
    }

    return ctx.db.insert("documents", {
      title: args.title,
      userId,
      parentDocument: args.parentDocument,
      isArchived: false,
      isPublished: false,
    });
  },
});

export const archive = mutation({
  args: {
    id: v.id("documents"),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Unauthorized");
    }
    const userId = identity.subject;
    //Check document tồn tại
    const existingDocument = await ctx.db.get(args.id);
    if (!existingDocument) {
      throw new Error("Document Not Found");
    }
    //Kiểm tra user
    if (existingDocument.userId !== userId) {
      throw new Error("Unauthorize");
    }

    //Đệ quy
    // - Lấy danh sách các note con
    const recursiveDocument = async (id: Id<"documents">) => {
      const children = await ctx.db
        .query("documents")
        .withIndex("byUserAndParent", (q) => {
          return q.eq("userId", userId).eq("parentDocument", id);
        })
        .collect();
      for (const child of children) {
        await ctx.db.patch(child._id, {
          isArchived: true,
        });
        await recursiveDocument(child._id);
      }
    };

    //Update
    const document = await ctx.db.patch(args.id, {
      isArchived: true,
    });
    await recursiveDocument(args.id); //Xóa tất cả con
    return document;
  },
});

export const getSidebar = query({
  args: {
    parentDocument: v.optional(v.id("documents")),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Unauthorized");
    }
    const userId = identity.subject;
    const documents = await ctx.db
      .query("documents")
      .withIndex("byUserAndParent", (q) => {
        return q.eq("userId", userId).eq("parentDocument", args.parentDocument);
      })
      .filter((q) => q.eq(q.field("isArchived"), false))
      .order("desc")
      .collect();
    return documents;
  },
});

export const getTrash = query({
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Unauthorized");
    }
    const userId = identity.subject;

    const documents = await ctx.db
      .query("documents")
      .withIndex("byUserId", (q) => q.eq("userId", userId))
      .filter((q) => q.eq(q.field("isArchived"), true))
      .order("desc")
      .collect();
    return documents;
  },
});

export const restore = mutation({
  args: {
    id: v.id("documents"),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Unauthorized");
    }
    const userId = identity.subject;

    const existingDocument = await ctx.db.get(args.id);
    if (!existingDocument) {
      throw new Error("Not found");
    }

    if (existingDocument.userId !== userId) {
      throw new Error("Unauthorized");
    }

    const parent = existingDocument.parentDocument
      ? await ctx.db.get(existingDocument.parentDocument)
      : null;

    return ctx.db.patch(args.id, {
      isArchived: false,
      parentDocument: parent?.userId === userId && !parent.isArchived
        ? parent._id
        : undefined,
    });
  },
});

export const remove = mutation({
  args: { id: v.id("documents") },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Unauthorized");
    }
    const userId = identity.subject;

    const existingDocument = await ctx.db.get(args.id);
    if (!existingDocument) {
      throw new Error("Not found");
    }

    if (existingDocument.userId !== userId) {
      throw new Error("Unauthorized");
    }

    if (!existingDocument.isArchived) {
      throw new Error("Move the document to Trash before deleting it");
    }

    return ctx.db.delete(args.id);
  },
});

export const getSearch = query({
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();

    if (!identity) {
      throw new Error("Not authenticated");
    }

    const userId = identity.subject;

    const documents = await ctx.db
      .query("documents")
      .withIndex("byUserId", (q) => q.eq("userId", userId))
      .filter((q) => q.eq(q.field("isArchived"), false))
      .order("desc")
      .collect();

    return documents;
  },
});

export const getById = query({
  args: { id: v.string() },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      return null;
    }

    const id = ctx.db.normalizeId("documents", args.id);
    const document = id ? await ctx.db.get(id) : null;
    return document?.userId === identity.subject ? document : null;
  },
});

export const getPublishedById = query({
  args: { id: v.string() },
  handler: async (ctx, args) => {
    const id = ctx.db.normalizeId("documents", args.id);
    const document = id ? await ctx.db.get(id) : null;
    return document?.isPublished && !document.isArchived ? document : null;
  },
});

export const update = mutation({
  args: {
    id: v.id('documents'),
    title: v.optional(v.string()),
    content: v.optional(v.string()),
    coverImage: v.optional(v.string()),
    icon: v.optional(v.string()),
    isPublished: v.optional(v.boolean())
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Not authenticated");
    }
    const userId = identity.subject;
    const existingDocument = await ctx.db.get(args.id);

    if (!existingDocument) {
      throw new Error("Document not found");
    }

    if (existingDocument.userId !== userId) {
      throw new Error("Unauthorized");
    };

    const { id, ...rest } = args;
    const document = await ctx.db.patch(id, {
      ...rest
    });

    return document;
  }
});

export const removeIcon = mutation({
  args: {
    id: v.id("documents")
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Unauthenticated")
    }
    const userId = identity.subject;
    const existingDocument = await ctx.db.get(args.id);
    if (!existingDocument) {
      throw new Error("Document not found")
    }
    if (userId !== existingDocument.userId) {
      throw new Error("Unauthorize")
    }
    const document = await ctx.db.patch(args.id, {
      icon: undefined
    });
    return document;
  }
})

export const removeCoverImage = mutation({
  args: {
    id: v.id("documents")
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Unauthenticated")
    }
    const userId = identity.subject;
    const existingDocument = await ctx.db.get(args.id);
    if (!existingDocument) {
      throw new Error("Document not found")
    }
    if (userId !== existingDocument.userId) {
      throw new Error("Unauthorize")
    }
    const document = await ctx.db.patch(args.id, {
      coverImage: undefined
    });
    return document;
  }
})
