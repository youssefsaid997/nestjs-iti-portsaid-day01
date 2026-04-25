import { Injectable, Logger, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  private readonly logger = new Logger('HTTP');

  use(req: Request, res: Response, next: NextFunction) {
    const { method, originalUrl } = req;

    console.log(`${method} uri:${originalUrl} ${Date.now()}`);
    this.logger.log(`${method} uri:${originalUrl} ${Date.now()}`);
    next();
  }
}
