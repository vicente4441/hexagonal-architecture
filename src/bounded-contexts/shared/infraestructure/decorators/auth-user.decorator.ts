import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export interface AuthenticatedRequest extends Request {
  user: { id: string; username: string; role: string };
}

export type TAuthUser = {
  id: string;
  username: string;
  role: string;
};

export const AuthUser = createParamDecorator(
  (_: unknown, ctx: ExecutionContext) => {
    const request = <AuthenticatedRequest>(
      ctx.switchToHttp().getRequest<Request>()
    );

    return request.user;
  },
);
