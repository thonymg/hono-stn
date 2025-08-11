import { createRoute, z } from "@hono/zod-openapi";
import * as HttpStatusCodes from "stoker/http-status-codes";
import { jsonContent, jsonContentRequired } from "stoker/openapi/helpers";
import { createErrorSchema, IdParamsSchema } from "stoker/openapi/schemas";

import { insertMessagesSchema, patchMessagesSchema, selectMessagesSchema } from "@/db/schema";
import { notFoundSchema } from "@/lib/constants";

const tags = ["Messages"];

export const list = createRoute({
  path: "/messages",
  method: "get",
  tags,
  responses: {
    [HttpStatusCodes.OK]: jsonContent(
      z.array(selectMessagesSchema),
      "The list of messages",
    ),
  },
});

export const listByUser = createRoute({
  path: "/users/{id}/messages",
  method: "get",
  request: {
    params: IdParamsSchema,
  },
  tags,
  responses: {
    [HttpStatusCodes.OK]: jsonContent(
      z.array(selectMessagesSchema),
      "The list of user messages",
    ),
    [HttpStatusCodes.NOT_FOUND]: jsonContent(
      notFoundSchema,
      "User not found",
    ),
  },
});

export const create = createRoute({
  path: "/messages",
  method: "post",
  request: {
    body: jsonContentRequired(
      insertMessagesSchema,
      "The message to create",
    ),
  },
  tags,
  responses: {
    [HttpStatusCodes.OK]: jsonContent(
      selectMessagesSchema,
      "The created message",
    ),
    [HttpStatusCodes.UNPROCESSABLE_ENTITY]: jsonContent(
      createErrorSchema(insertMessagesSchema),
      "The validation error(s)",
    ),
  },
});

export const getOne = createRoute({
  path: "/messages/{id}",
  method: "get",
  request: {
    params: IdParamsSchema,
  },
  tags,
  responses: {
    [HttpStatusCodes.OK]: jsonContent(
      selectMessagesSchema,
      "The requested message",
    ),
    [HttpStatusCodes.NOT_FOUND]: jsonContent(
      notFoundSchema,
      "Message not found",
    ),
  },
});

export const patch = createRoute({
  path: "/messages/{id}",
  method: "patch",
  request: {
    params: IdParamsSchema,
    body: jsonContentRequired(
      patchMessagesSchema,
      "The message updates",
    ),
  },
  tags,
  responses: {
    [HttpStatusCodes.OK]: jsonContent(
      selectMessagesSchema,
      "The updated message",
    ),
    [HttpStatusCodes.NOT_FOUND]: jsonContent(
      notFoundSchema,
      "Message not found",
    ),
    [HttpStatusCodes.FORBIDDEN]: jsonContent(
      notFoundSchema,
      "Access denied - not message owner",
    ),
    [HttpStatusCodes.UNPROCESSABLE_ENTITY]: jsonContent(
      createErrorSchema(patchMessagesSchema)
        .or(createErrorSchema(IdParamsSchema)),
      "The validation error(s)",
    ),
  },
});

export const remove = createRoute({
  path: "/messages/{id}",
  method: "delete",
  request: {
    params: IdParamsSchema,
  },
  tags,
  responses: {
    [HttpStatusCodes.NO_CONTENT]: {
      description: "Message deleted",
    },
    [HttpStatusCodes.NOT_FOUND]: jsonContent(
      notFoundSchema,
      "Message not found",
    ),
    [HttpStatusCodes.FORBIDDEN]: jsonContent(
      notFoundSchema,
      "Access denied - not message owner",
    ),
  },
});

export type ListRoute = typeof list;
export type ListByUserRoute = typeof listByUser;
export type CreateRoute = typeof create;
export type GetOneRoute = typeof getOne;
export type PatchRoute = typeof patch;
export type RemoveRoute = typeof remove;