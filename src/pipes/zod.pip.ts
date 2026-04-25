import { BadRequestException, PipeTransform } from '@nestjs/common';
import * as z from 'zod'; // v4

// validation == > zod ==> dtos file with schema of zod and get types of DTOs with z.infer
// create custom pipe as it is shown below
// use custom pipe anywhere i want

export class ZopPipe implements PipeTransform {
  constructor(private readonly schema: z.ZodType) {}

  transform(value: unknown) {
    const result = this.schema.safeParse(value);

    if (!result.success) {
      throw new BadRequestException({
        message: 'Validation error',
        errors: result.error.issues.map((issue) => ({
          field: issue.path.join(' '),
          message: issue.message,
        })),
      });
    }

    return result.data;
  }
}
