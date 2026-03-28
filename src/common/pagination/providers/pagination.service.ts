import { Injectable } from '@nestjs/common';
import { Request } from 'express';
import { Paginated } from '../interface/paginated.interface';

@Injectable()
export class PaginationService {
  public async allQueryAndPaginated<
    T,
    TQuery extends { limit?: number; page?: number },
  >(
    model: {
      findMany: (args: any) => Promise<T[]>;
      count: (args: any) => Promise<number>;
    },
    query: TQuery,
    req: Request,
    options?: {
      include?: Record<string, boolean>;
      ignoreFields?: string[];
    },
  ): Promise<Paginated<T>> {
    const { page = 1, limit = 2, ...filter } = query;
    const ignoreFields = options?.ignoreFields ?? [];

    const dynamicWhere = Object.entries(filter)
      .filter(([key, value]) => {
        const isIgnored = ignoreFields.includes(key);
        const isValidValue = value != null && value !== '';
        return !isIgnored && isValidValue;
      })
      .map(([key, value]) => {
        const isNumber = !isNaN(Number(value));

        if (isNumber) {
          return { [key]: Number(value) };
        }

        return {
          [key]: {
            contains: value,
            mode: 'insensitive',
          },
        };
      });

    const where = dynamicWhere.length > 0 ? { OR: dynamicWhere } : undefined;

    const skip = (page - 1) * limit;

    const [data, totalItems] = await Promise.all([
      model.findMany({
        where,
        skip,
        take: Number(limit),
      }),
      model.count({
        where,
      }),
    ]);

    const totalPages = Math.ceil(totalItems / limit);

    const buildLink = (newPage: number) => {
      const queryParams = { ...req.query, page: newPage, limit };

      const queryString = Object.entries(queryParams)
        .map(([key, value]) => `${key}=${value}`)
        .join('&');

      return `${req.protocol}://${req.get('host')}${req.baseUrl}${req.path}?${queryString}`;
    };

    return {
      data,
      meta: {
        itemsPerPage: Number(limit),
        totalItems,
        currentPage: Number(page),
        totalPages,
      },
      links: {
        first: buildLink(1),
        last: buildLink(totalPages),
        current: buildLink(page),
        next: page < totalPages ? buildLink(page + 1) : 'no more',
        previous: page > 1 ? buildLink(page - 1) : 'no more',
      },
    };
  }
}
