import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { I18nService } from 'nestjs-i18n';
import { mergeMap } from 'rxjs/operators';
import { from, of } from 'rxjs';
import { I18nRequest } from 'types/I18nRequest';
import { ApiResponseType } from '../../types/responseType';

@Injectable()
export class I18nInterceptor implements NestInterceptor {
  constructor(private readonly i18n: I18nService) {}

  intercept(context: ExecutionContext, next: CallHandler) {
    const req = context.switchToHttp().getRequest<I18nRequest>();

    // priority: user -> query/header -> default
    const lang = req.user?.language || req.i18nLang || 'en';

    console.log('LANG:', lang);

    return next.handle().pipe(
      mergeMap((data: ApiResponseType) => {
        if (!data || !data.message) return of(data);

        return from(
          Promise.resolve(
            this.i18n.translate(`common.${data.message}`, { lang }),
          ),
        ).pipe(
          mergeMap((translatedMessage) =>
            of({
              ...data,
              message: translatedMessage,
            }),
          ),
        );
      }),
    );
  }
}
