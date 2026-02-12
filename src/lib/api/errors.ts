import { NextRequest, NextResponse } from "next/server";
import { ZodError } from "zod";

export class AppError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public code?: string
  ) {
    super(message);
    this.name = "AppError";
  }
}

export class DatabaseError extends Error {
  constructor(message: string, public cause?: unknown) {
    super(message);
    this.name = "DatabaseError";
  }
}

export class NotFoundError extends AppError {
  constructor(resource: string = "Resource") {
    super(404, `${resource} not found`, "NOT_FOUND");
    this.name = "NotFoundError";
  }
}

export class ValidationError extends AppError {
  constructor(message: string, public details?: unknown) {
    super(400, message, "VALIDATION_ERROR");
    this.name = "ValidationError";
  }
}

export class UnauthorizedError extends AppError {
  constructor(message: string = "Unauthorized") {
    super(401, message, "UNAUTHORIZED");
    this.name = "UnauthorizedError";
  }
}

export class ForbiddenError extends AppError {
  constructor(message: string = "Forbidden") {
    super(403, message, "FORBIDDEN");
    this.name = "ForbiddenError";
  }
}

export class RateLimitError extends AppError {
  constructor() {
    super(429, "Too many requests", "RATE_LIMIT_EXCEEDED");
    this.name = "RateLimitError";
  }
}

export function successResponse(data: unknown, status: number = 200): NextResponse {
  return NextResponse.json({ success: true, data }, { status });
}

export function paginatedResponse(
  data: unknown[],
  total: number,
  page: number,
  limit: number
): NextResponse {
  return NextResponse.json({
    success: true,
    data,
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  });
}

export function errorResponse(
  message: string,
  status: number = 500,
  code?: string,
  details?: unknown
): NextResponse {
  return NextResponse.json(
    {
      success: false,
      error: Object.assign({ message, code }, details ? { details } : {}),
    },
    { status }
  );
}

type RouteHandler = (
  req: NextRequest,
  context?: any
) => Promise<NextResponse>;

export function asyncHandler(handler: RouteHandler): RouteHandler {
  return async (req: NextRequest, context?: any) => {
    try {
      return await handler(req, context);
    } catch (error) {
      if (error instanceof AppError) {
        return errorResponse(error.message, error.statusCode, error.code);
      }

      if (error instanceof ZodError) {
        const issues = error.issues ?? (error as any).errors ?? [];
        const messages = issues.map((e: any) => `${(e.path || []).join(".")}: ${e.message}`);
        return errorResponse("Validation failed", 400, "VALIDATION_ERROR", messages);
      }

      if (error instanceof DatabaseError) {
        console.error("[DB_ERROR]", error.message, error.cause);
        return errorResponse("Database error", 500, "DATABASE_ERROR");
      }

      console.error("[UNHANDLED_ERROR]", error);
      return errorResponse("Internal server error", 500, "INTERNAL_ERROR");
    }
  };
}
