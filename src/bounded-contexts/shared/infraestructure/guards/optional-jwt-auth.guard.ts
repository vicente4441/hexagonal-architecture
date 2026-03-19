import { ExecutionContext, Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class OptionalJwtGuard extends AuthGuard('jwt') {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    return await Promise.resolve(
      super.canActivate(context) as Promise<boolean>,
    ).catch(() => true);
  }

  handleRequest<T>(_err: any, user: T): T | null {
    return user || null;
  }
}
