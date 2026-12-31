import { useCopy, type MessageKey } from '~/i18n/config'

export function SectionHeader({ id, titleKey }: { id: string; titleKey: MessageKey }) {
  const t = useCopy()
  return <h2 id={`h-${id}`} tabIndex={-1}>{t(titleKey)}</h2>
}
