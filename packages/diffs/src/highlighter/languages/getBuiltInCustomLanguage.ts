import type {
  DynamicImportLanguageRegistration,
  LanguageRegistration,
} from 'shiki';

import agdaGrammar from './agda.tmLanguage.json';

const builtInCustomLanguages = new Map<string, DynamicImportLanguageRegistration>(
  [
    [
      'agda',
      async () => ({
        default: [
          {
            ...(agdaGrammar as LanguageRegistration),
            name: 'agda',
            aliases: ['Agda'],
          },
        ],
      }),
    ],
  ]
);

export function getBuiltInCustomLanguage(
  lang: string
): DynamicImportLanguageRegistration | undefined {
  return builtInCustomLanguages.get(lang);
}
