import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react'

interface RouterContextValue {
  pathname: string
  search: string
  query: URLSearchParams
  navState: unknown
  navigate: (to: string, options?: { replace?: boolean; state?: unknown }) => void
}

const RouterContext = createContext<RouterContextValue | null>(null)

function readLocation() {
  return {
    pathname: window.location.pathname || '/',
    search: window.location.search || '',
  }
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [loc, setLoc] = useState(readLocation)
  const [navState, setNavState] = useState<unknown>(() => window.history.state)

  useEffect(() => {
    const onPopState = (event: PopStateEvent) => {
      setLoc(readLocation())
      setNavState(event.state)
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigate = useCallback(
    (to: string, options?: { replace?: boolean; state?: unknown }) => {
      const nextState = options?.state ?? null
      if (options?.replace) {
        window.history.replaceState(nextState, '', to)
      } else {
        window.history.pushState(nextState, '', to)
      }
      setLoc(readLocation())
      setNavState(nextState)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    [],
  )

  const query = useMemo(() => new URLSearchParams(loc.search), [loc.search])

  const value = useMemo<RouterContextValue>(
    () => ({
      pathname: loc.pathname,
      search: loc.search,
      query,
      navState,
      navigate,
    }),
    [loc.pathname, loc.search, query, navState, navigate],
  )

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext)
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider')
  }
  return ctx
}

interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string
  state?: unknown
}

export function Link({ to, state, onClick, children, ...rest }: LinkProps) {
  const { navigate } = useRouter()

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.altKey ||
      e.ctrlKey ||
      e.shiftKey ||
      rest.target === '_blank'
    ) {
      return
    }
    e.preventDefault()
    navigate(to, { state })
  }

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  )
}
