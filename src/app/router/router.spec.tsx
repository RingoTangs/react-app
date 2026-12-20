import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router'
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { reportError } from '../reportError'
import { createHistoryOptions, router } from './router'

vi.mock('../reportError', () => ({ reportError: vi.fn() }))

const clients: QueryClient[] = []
function setup(path = '/') {
  const queryClient = new QueryClient()
  clients.push(queryClient)
  const instance = createRouter({
    ...router.options,
    // 普通导航测试固定使用根路径，部署前缀由独立 History 测试覆盖。
    basepath: '/',
    // 让意图预加载立即触发，避免延迟计时器使断言提前通过。
    defaultPreloadDelay: 0,
    history: createMemoryHistory({ initialEntries: [path] }),
    context: { queryClient },
  })
  render(
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={instance} />
    </QueryClientProvider>,
  )
  return instance
}

beforeEach(() => {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
})

afterEach(() => {
  cleanup()
  clients.splice(0).forEach((client) => client.clear())
  vi.useRealTimers()
  vi.restoreAllMocks()
  vi.clearAllMocks()
})

describe('演示：Loading Demo', () => {
  it('加载演示不按意图预加载，首次和再次进入均显示加载反馈', async () => {
    const instance = setup()
    await screen.findByText('Router Loading')
    vi.useFakeTimers()
    const advance = async (ms: number) => {
      await act(async () => {
        await vi.advanceTimersByTimeAsync(ms)
      })
    }
    const preload = vi.spyOn(instance, 'preloadRoute')
    for (let i = 0; i < 2; i++) {
      const link = screen.getByText('Router Loading')
      fireEvent.mouseEnter(link)
      expect(preload).not.toHaveBeenCalled()
      fireEvent.click(link)
      await advance(200)
      expect(screen.getByText('Loading...')).toBeVisible()
      await advance(1500)
      fireEvent.click(screen.getByText('Back to Home'))
      await advance(0)
    }
    expect(screen.getByText('Router Loading')).toBeVisible()
  })
})

describe('演示：Error Demo', () => {
  it('站内渲染错误触发上报并允许返回首页', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    vi.spyOn(console, 'warn').mockImplementation(() => {})
    const instance = setup()
    fireEvent.click(await screen.findByText('Error Boundary'))
    expect(await screen.findByText('500')).toBeVisible()
    expect(reportError).toHaveBeenCalledWith(
      expect.objectContaining({
        message: expect.stringContaining('Intentional error'),
      }),
    )
    fireEvent.click(screen.getByText('Go Back'))
    await waitFor(() => {
      expect(instance.state.location.pathname).toBe('/')
      expect(screen.queryByText('500')).not.toBeInTheDocument()
    })
  })
})

it('直接访问未知地址时显示 404 标题并隐藏返回按钮', async () => {
  const instance = setup('/missing')
  expect(await screen.findByText('404')).toBeVisible()
  expect(document.title).toContain('404 - Page Not Found')
  expect(screen.queryByText('Go Back')).toBeNull()
  fireEvent.click(screen.getByText('Back to Home'))
  await waitFor(() => expect(instance.state.location.pathname).toBe('/'))
})

it('直接访问时 loader 失败可以原地重试', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {})
  vi.spyOn(console, 'warn').mockImplementation(() => {})
  const root = createRootRoute()
  const loader = vi
    .fn()
    .mockRejectedValueOnce(new Error('Failed'))
    .mockResolvedValue('OK')
  const home = createRoute({
    getParentRoute: () => root,
    path: '/',
    loader,
    component: () => <h1>Recovered</h1>,
  })
  const instance = createRouter({
    routeTree: root.addChildren([home]),
    history: createMemoryHistory(),
    defaultErrorComponent: router.options.defaultErrorComponent,
  })
  render(<RouterProvider router={instance} />)
  const retry = await screen.findByText('Retry')
  expect(screen.queryByText('Go Back')).toBeNull()
  fireEvent.click(retry)
  expect(await screen.findByText('Recovered')).toBeVisible()
  expect(loader).toHaveBeenCalledTimes(2)
})

function createHistoryRouter(mode: string, base: string) {
  const root = createRootRoute()
  const home = createRoute({ getParentRoute: () => root, path: '/' })
  const detail = createRoute({
    getParentRoute: () => root,
    path: '/history-test',
  })
  return createRouter({
    routeTree: root.addChildren([home, detail]),
    ...createHistoryOptions(mode, base),
  })
}

it.each([
  ['browser', '/', '/history-test'],
  ['browser', '/react-app/', '/react-app/history-test'],
  ['hash', '/', '/#/history-test'],
  ['hash', '/react-app/', '/react-app/#/history-test'],
])('%s 模式下部署到 %s 后导航与返回首页', async (mode, base, target) => {
  const initial = base + (mode === 'hash' ? '#/' : '')
  window.history.replaceState(null, '', initial)
  const instance = createHistoryRouter(mode, base)
  try {
    for (const [to, expected] of [
      ['/history-test', target],
      ['/', initial],
    ] as const) {
      const home = instance.buildLocation({ to: '/' }).href
      instance.history.replace(to === '/' ? home : home.replace(/\/?$/, to))
      await waitFor(() =>
        expect(window.location.pathname + window.location.hash).toBe(expected),
      )
      // 从当前地址重新创建路由，模拟刷新后读取部署路径。
      const restored = createHistoryRouter(mode, base)
      try {
        await restored.load()
        expect(restored.state.matches.at(-1)?.routeId).toBe(to)
        expect(restored.state.location.pathname).toBe(to)
      } finally {
        restored.history.destroy()
      }
    }
  } finally {
    instance.history.destroy()
    window.history.replaceState(null, '', '/')
  }
})
