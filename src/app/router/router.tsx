import {
  createBrowserHistory,
  createHashHistory,
  createRouter,
} from '@tanstack/react-router'
import { NotFound } from '@/components/NotFound'
import { queryClient } from '../queryClient'
import { reportError } from '../reportError'
import { RouterError } from './RouterError'
import { RouterPending } from './RouterPending'
import { routeTree } from './routeTree.gen'

export function createHistoryOptions(mode: string | undefined, base: string) {
  // Hash 中的路由从根路径开始，避免和 Hash 外的部署前缀重复。
  return mode === 'hash'
    ? { history: createHashHistory(), basepath: '/' }
    : { history: createBrowserHistory(), basepath: base }
}

export const router = createRouter({
  routeTree,
  ...createHistoryOptions(
    import.meta.env.VITE_ROUTER_HISTORY,
    import.meta.env.BASE_URL,
  ),
  context: { queryClient },

  // 服务端数据的新鲜度由 React Query 管理。
  defaultPreload: 'intent',
  defaultPreloadStaleTime: 0,

  defaultPendingComponent: RouterPending,
  defaultPendingMs: 150,
  defaultPendingMinMs: 300,

  defaultErrorComponent: RouterError,
  defaultNotFoundComponent: () => <NotFound />,
  defaultOnCatch: (error) => {
    reportError(error)
  },
  scrollRestoration: true,
})
