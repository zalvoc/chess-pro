import { useState, type FormEvent } from 'react'
import { Link, createFileRoute, useNavigate } from '@tanstack/react-router'
import {
  ArrowRight,
  Bot,
  ChevronRight,
  Clock3,
  History,
  Sparkles,
  Users,
} from 'lucide-react'

import { SiteHeader } from '@/components/site-header'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

import type { GameRecord } from '@/lib/chess/types'
import { useHistory } from '@/lib/history'
import {
  createRoomCode,
  createSeat,
  parseRoomCode,
  saveSeat,
} from '@/lib/online/room'

export const Route = createFileRoute('/')({
  ssr: false,
  head: () => ({
    meta: [{ title: 'Grandmaster Analyzer · Play Chess' }],
  }),
  component: HomePage,
})

function HomePage() {
  const navigate = useNavigate()
  const history = useHistory()

  const [roomInput, setRoomInput] = useState('')
  const [roomError, setRoomError] = useState('')

  // Create an online room and save the host seat before opening it.
  const createOnlineRoom = () => {
    try {
      const code = createRoomCode()

      saveSeat(code, createSeat('host', 'w'))

      void navigate({
        to: '/play/online',
        search: { room: code },
      })
    } catch {
      setRoomError('Could not create a room. Please try again.')
    }
  }

  // Accept both a six-character room code and a complete invite link.
  const joinOnlineRoom = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const code = parseRoomCode(roomInput)

    if (!code) {
      setRoomError('Enter a valid room code or invitation link.')
      return
    }

    setRoomError('')

    void navigate({
      to: '/play/online',
      search: { room: code },
    })
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
        {/* Welcome section */}
        <section className="mb-10 sm:mb-14">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold tracking-wide text-muted-foreground">
            <Sparkles className="size-3.5" />
            CHESS · PLAY · ANALYZE
          </div>

          <h1 className="max-w-3xl text-4xl font-black leading-[1.08] tracking-tight text-balance sm:text-6xl">
            Every great game
            <br />
            starts with <span className="text-primary">one move.</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Choose your opponent, start a new game, and improve your chess
            with move-by-move analysis.
          </p>
        </section>

        {/* Game modes */}
        <section aria-labelledby="game-modes-title">
          <div className="mb-5">
            <h2
              id="game-modes-title"
              className="text-xl font-bold tracking-tight sm:text-2xl"
            >
              Choose your game
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Select a game mode to get started.
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {/* Online mode */}
            <article className="glass flex flex-col rounded-2xl p-5 sm:p-6">
              <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Users className="size-6" />
              </div>

              <h3 className="text-lg font-bold">
                Play vs Friend Online
              </h3>

              <p className="mt-2 min-h-12 text-sm leading-relaxed text-muted-foreground">
                Challenge a friend from anywhere. Create an invitation
                or join an existing room.
              </p>

              <Button
                className="mt-6 h-11 w-full font-bold"
                onClick={createOnlineRoom}
              >
                Create online game
                <ArrowRight />
              </Button>

              <div className="my-5 border-t border-white/10" />

              <p className="mb-2 text-sm font-semibold">
                Join a friend's game
              </p>

              <form onSubmit={joinOnlineRoom} className="flex gap-2">
                <Input
                  value={roomInput}
                  onChange={(event) => {
                    setRoomInput(event.target.value)
                    setRoomError('')
                  }}
                  placeholder="Room code or invite link"
                  aria-label="Room code or invitation link"
                  className="h-10 min-w-0"
                />

                <Button type="submit" variant="secondary" className="h-10">
                  Join
                </Button>
              </form>

              {roomError && (
                <p role="alert" className="mt-2 text-xs text-destructive">
                  {roomError}
                </p>
              )}
            </article>

            {/* Bot mode */}
            <article className="glass flex flex-col rounded-2xl p-5 sm:p-6">
              <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-white/5 text-foreground">
                <Bot className="size-6" />
              </div>

              <h3 className="text-lg font-bold">Bot</h3>

              <p className="mt-2 min-h-12 text-sm leading-relaxed text-muted-foreground">
                Play against Stockfish. Choose your level and test
                your chess skills.
              </p>

              <Button
                asChild
                variant="secondary"
                className="mt-6 h-11 w-full font-bold"
              >
                <Link to="/play/bot">
                  Play vs Bot
                  <ArrowRight />
                </Link>
              </Button>

              <div className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
                <Sparkles className="size-3.5" />
                Powered by Stockfish
              </div>
            </article>

            {/* Local mode */}
            <article className="glass flex flex-col rounded-2xl p-5 sm:p-6">
              <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-white/5 text-foreground">
                <Clock3 className="size-6" />
              </div>

              <h3 className="text-lg font-bold">Pass & Play</h3>

              <p className="mt-2 min-h-12 text-sm leading-relaxed text-muted-foreground">
                Play with another person on the same device.
                Take turns moving the pieces.
              </p>

              <Button
                asChild
                variant="secondary"
                className="mt-6 h-11 w-full font-bold"
              >
                <Link to="/play/local">
                  Start local game
                  <ArrowRight />
                </Link>
              </Button>

              <div className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
                <Users className="size-3.5" />
                Two players · One board
              </div>
            </article>
          </div>
        </section>

        {/* Game history */}
        <section className="mt-12 sm:mt-16" aria-labelledby="history-title">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <h2
                id="history-title"
                className="flex items-center gap-2 text-xl font-bold tracking-tight sm:text-2xl"
              >
                <History className="size-5 text-muted-foreground" />
                Game History
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                Your completed games saved on this device.
              </p>
            </div>

            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs tabular-nums text-muted-foreground">
              {history.length} games
            </span>
          </div>

          {history.length === 0 ? (
            <div className="glass rounded-2xl px-5 py-10 text-center sm:px-8">
              <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-white/5">
                <History className="size-5 text-muted-foreground" />
              </div>

              <h3 className="font-bold">No games yet</h3>

              <p className="mt-2 text-sm text-muted-foreground">
                Your completed games will appear here.
                Start playing to build your history.
              </p>

              <Button
                asChild
                variant="secondary"
                className="mt-5"
              >
                <Link to="/play/bot">
                  Start your first game
                  <ArrowRight />
                </Link>
              </Button>
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025]">
              {history.map((game) => (
                <HistoryItem key={game.id} game={game} />
              ))}
            </div>
          )}
        </section>

        <footer className="mt-14 border-t border-white/10 pt-5 text-center text-xs text-muted-foreground">
          Grandmaster Analyzer · Play smarter. Improve every move.
        </footer>
      </main>
    </div>
  )
}

function HistoryItem({ game }: { game: GameRecord }) {
  const result =
    game.result.winner === null
      ? 'Draw'
      : game.result.winner === 'w'
        ? `${game.white} won`
        : `${game.black} won`

  const mode =
    game.mode === 'online'
      ? 'Online'
      : game.mode === 'bot'
        ? 'Bot'
        : game.mode === 'local'
          ? 'Pass & Play'
          : 'Sample'

  const date = new Date(game.playedAt).toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })

  return (
    <Link
      to="/review/$gameId"
      params={{ gameId: game.id }}
      className="group flex items-center gap-3 border-b border-white/10 px-4 py-4 outline-none transition-colors last:border-b-0 hover:bg-white/[0.045] focus-visible:bg-white/[0.06] sm:px-5"
    >
      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/5">
        <History className="size-4 text-muted-foreground" />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold">
          {game.white} <span className="text-muted-foreground">vs</span>{' '}
          {game.black}
        </p>

        <p className="mt-1 text-xs text-muted-foreground">
          {mode} · {date} · {game.moves.length} moves
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <span
          className={`hidden text-xs font-semibold sm:block ${
            game.result.winner === null
              ? 'text-muted-foreground'
              : 'text-primary'
          }`}
        >
          {result}
        </span>

        <ChevronRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
      </div>
    </Link>
  )
}
