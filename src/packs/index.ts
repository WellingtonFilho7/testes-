/**
 * Registro de pacotes de idioma. Para adicionar um idioma/exame:
 *   1. crie src/packs/<id>/index.ts exportando um LanguagePack;
 *   2. adicione-o à lista abaixo.
 */
import type { LanguagePack } from '../core/types';
import { hebrewYael } from './hebrew-yael';
import { spanishDele } from './spanish-dele';

export const PACKS: LanguagePack[] = [hebrewYael, spanishDele];

export function getPack(id: string | null | undefined): LanguagePack | undefined {
  return PACKS.find((p) => p.id === id);
}
