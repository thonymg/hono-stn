import { eq } from "drizzle-orm";
import * as HttpStatusCodes from "stoker/http-status-codes";
import * as HttpStatusPhrases from "stoker/http-status-phrases";

import type { AppRouteHandler } from "@/lib/types";

import db from "@/db";
import { messages, users } from "@/db/schema";
import { ZOD_ERROR_CODES, ZOD_ERROR_MESSAGES } from "@/lib/constants";

import type { CreateRoute, GetOneRoute, ListByUserRoute, ListRoute, PatchRoute, RemoveRoute } from "./messages.routes";

export const list: AppRouteHandler<ListRoute> = async (c) => {
  const messagesList = await db.query.messages.findMany({
    with: {
      user: {
        columns: {
          id: true,
          name: true,
          username: true,
        },
      },
    },
  });
  return c.json(messagesList);
};

export const listByUser: AppRouteHandler<ListByUserRoute> = async (c) => {
  const { id } = c.req.valid("param");
  
  const user = await db.query.users.findFirst({
    where: eq(users.id, id),
  });
  
  if (!user) {
    return c.json(
      { message: HttpStatusPhrases.NOT_FOUND },
      HttpStatusCodes.NOT_FOUND,
    );
  }
  
  const userMessages = await db.query.messages.findMany({
    where: eq(messages.userId, id),
  });
  
  return c.json(userMessages, HttpStatusCodes.OK);
};

export const create: AppRouteHandler<CreateRoute> = async (c) => {
  const message = c.req.valid("json");
  
  const userExists = await db.query.users.findFirst({
    where: eq(users.id, message.userId),
  });
  
  if (!userExists) {
    return c.json(
      {
        success: false,
        error: {
          issues: [
            {
              code: "invalid_type",
              path: ["userId"],
              message: "User not found",
            },
          ],
          name: "ZodError",
        },
      },
      HttpStatusCodes.UNPROCESSABLE_ENTITY,
    );
  }
  
  const [inserted] = await db.insert(messages).values(message).returning();
  return c.json(inserted, HttpStatusCodes.OK);
};

export const getOne: AppRouteHandler<GetOneRoute> = async (c) => {
  const { id } = c.req.valid("param");
  const message = await db.query.messages.findFirst({
    where: eq(messages.id, id),
    with: {
      user: {
        columns: {
          id: true,
          name: true,
          username: true,
        },
      },
    },
  });

  if (!message) {
    return c.json(
      { message: HttpStatusPhrases.NOT_FOUND },
      HttpStatusCodes.NOT_FOUND,
    );
  }

  return c.json(message, HttpStatusCodes.OK);
};

const checkMessageOwnership = (messageUserId: number, requestUserId: number) => {
  return messageUserId === requestUserId;
};

export const patch: AppRouteHandler<PatchRoute> = async (c) => {
  const { id } = c.req.valid("param");
  const updates = c.req.valid("json");
  
  const requestUserId = Number(c.req.header("x-user-id"));
  
  if (!requestUserId) {
    return c.json(
      {
        success: false,
        error: {
          issues: [
            {
              code: "custom",
              path: [],
              message: "User ID required in x-user-id header",
            },
          ],
          name: "ZodError",
        },
      },
      HttpStatusCodes.UNPROCESSABLE_ENTITY,
    );
  }

  if (Object.keys(updates).length === 0) {
    return c.json(
      {
        success: false,
        error: {
          issues: [
            {
              code: ZOD_ERROR_CODES.INVALID_UPDATES,
              path: [],
              message: ZOD_ERROR_MESSAGES.NO_UPDATES,
            },
          ],
          name: "ZodError",
        },
      },
      HttpStatusCodes.UNPROCESSABLE_ENTITY,
    );
  }
  
  const existingMessage = await db.query.messages.findFirst({
    where: eq(messages.id, id),
  });
  
  if (!existingMessage) {
    return c.json(
      { message: HttpStatusPhrases.NOT_FOUND },
      HttpStatusCodes.NOT_FOUND,
    );
  }
  
  if (!checkMessageOwnership(existingMessage.userId, requestUserId)) {
    return c.json(
      { message: "Access denied - not message owner" },
      HttpStatusCodes.FORBIDDEN,
    );
  }

  const [message] = await db.update(messages)
    .set(updates)
    .where(eq(messages.id, id))
    .returning();

  return c.json(message, HttpStatusCodes.OK);
};

export const remove: AppRouteHandler<RemoveRoute> = async (c) => {
  const { id } = c.req.valid("param");
  
  const requestUserId = Number(c.req.header("x-user-id"));
  
  if (!requestUserId) {
    return c.json(
      { message: "User ID required in x-user-id header" },
      HttpStatusCodes.FORBIDDEN,
    );
  }
  
  const existingMessage = await db.query.messages.findFirst({
    where: eq(messages.id, id),
  });
  
  if (!existingMessage) {
    return c.json(
      { message: HttpStatusPhrases.NOT_FOUND },
      HttpStatusCodes.NOT_FOUND,
    );
  }
  
  if (!checkMessageOwnership(existingMessage.userId, requestUserId)) {
    return c.json(
      { message: "Access denied - not message owner" },
      HttpStatusCodes.FORBIDDEN,
    );
  }
  
  const result = await db.delete(messages).where(eq(messages.id, id));

  if (result.rowsAffected === 0) {
    return c.json(
      { message: HttpStatusPhrases.NOT_FOUND },
      HttpStatusCodes.NOT_FOUND,
    );
  }

  return c.body(null, HttpStatusCodes.NO_CONTENT);
};