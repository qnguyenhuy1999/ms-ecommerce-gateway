interface MiddlewareError {
  name: string;
  message: string;
  stack?: string;
}

export type { MiddlewareError };
