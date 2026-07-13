import { useEffect } from 'react'

const DEFAULT_TITLE = 'DigiFin – Platformë për Edukim Financiar dhe Digjital'

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title || DEFAULT_TITLE
    return () => {
      document.title = DEFAULT_TITLE
    }
  }, [title])
}
