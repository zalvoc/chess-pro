import { createFileRoute } from '@tanstack/react-router'
import { BoardSkeleton } from '@/components/game/board-skeleton'
import { LocalGame } from './play/local'

export const Route = createFileRoute('/')({
  // The game restores browser-local drafts and is intentionally client-only.
  ssr: false,
  pendingComponent: BoardSkeleton,
  component: LocalGame,
})
