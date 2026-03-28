import { Request } from 'express';

export interface I18nRequest extends Request {
  user?: {
    language?: string;
  };
  i18nLang?: string;
}
