import {
  QueryClient,
  QueryClientProvider,
  queryOptions,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'
import {
  createMemoryHistory,
  createRootRouteWithContext,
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
import { afterEach, expect, it, vi } from 'vitest'
import { router } from './router'

const queryPath = '/query-test'

const clients: QueryClient[] = []

afterEach(() => {
  cleanup()
  clients.splice(0).forEach((client) => client.clear())
  vi.restoreAllMocks()
})

function setup(mode: 'static' | 'fresh' = 'static') {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false, staleTime: 30_000 } },
  })
  clients.push(client)
  const queryFn = vi.fn(async () => 'Updated')
  const options = queryOptions({ queryKey: ['sample'], queryFn })
  const root = createRootRouteWithContext<{ queryClient: QueryClient }>()()
  const home = createRoute({
    getParentRoute: () => root,
    path: '/',
    component: () => <p>Home</p>,
  })
  const observed = vi.fn()
  const detail = createRoute({
    getParentRoute: () => root,
    path: queryPath,
    loader: async ({ context }) => {
      await context.queryClient.query(
        mode === 'static' ? { ...options, staleTime: 'static' } : options,
      )
    },
    component: function Detail() {
      const providerClient = useQueryClient()
      const { data } = useQuery(options)
      observed(providerClient)
      return <p>{data}</p>
    },
  })
  const instance = createRouter({
    routeTree: root.addChildren([home, detail]),
    history: createMemoryHistory({ initialEntries: ['/'] }),
    context: { queryClient: client },
    defaultPreload: router.options.defaultPreload,
    defaultPreloadStaleTime: router.options.defaultPreloadStaleTime,
    defaultErrorComponent: router.options.defaultErrorComponent,
  })
  render(
    <QueryClientProvider client={client}>
      <RouterProvider router={instance} />
    </QueryClientProvider>,
  )
  const navigate = async (to: '/' | typeof queryPath = queryPath) => {
    await act(async () => {
      instance.history.push(to)
    })
    await waitFor(() => {
      expect(instance.state.location.pathname).toBe(to)
      expect(instance.state.isLoading).toBe(false)
    })
  }
  function seedStale() {
    client.setQueryData(options.queryKey, 'Cached', {
      updatedAt: Date.now() - 60_000,
    })
  }
  return { client, queryFn, observed, instance, navigate, seedStale }
}

it('路由上下文与组件共享同一查询客户端', async () => {
  const { instance, navigate, observed } = setup()
  await screen.findByText('Home')
  await navigate()
  expect(observed.mock.lastCall?.[0]).toBe(instance.options.context.queryClient)
})

it('组件挂载时复用 loader 首次查询结果', async () => {
  const { navigate, queryFn, client } = setup()
  await screen.findByText('Home')
  await navigate()
  expect(await screen.findByText('Updated')).toBeVisible()
  expect(client.getQueryData(['sample'])).toBe('Updated')
  expect(queryFn).toHaveBeenCalledTimes(1)
})

it('预加载后正式导航复用缓存', async () => {
  const { instance, navigate, queryFn } = setup()
  await screen.findByText('Home')
  await act(async () => {
    await instance.preloadRoute({ to: queryPath })
  })
  expect(queryFn).toHaveBeenCalledTimes(1)
  await navigate()
  expect(await screen.findByText('Updated')).toBeVisible()
  expect(queryFn).toHaveBeenCalledTimes(1)
})

it('新鲜期内重新进入页面不重复请求', async () => {
  const { navigate, queryFn } = setup('fresh')
  await screen.findByText('Home')
  await navigate()
  await navigate('/')
  expect(await screen.findByText('Home')).toBeVisible()
  await navigate()
  expect(await screen.findByText('Updated')).toBeVisible()
  expect(queryFn).toHaveBeenCalledTimes(1)
})

it('static 预取允许先展示过期缓存，组件随后刷新', async () => {
  const { navigate, queryFn, seedStale } = setup()
  await screen.findByText('Home')
  seedStale()
  let resolve!: (value: string) => void
  queryFn.mockImplementationOnce(
    () =>
      new Promise<string>((done) => {
        resolve = done
      }),
  )
  await navigate()
  expect(await screen.findByText('Cached')).toBeVisible()
  expect(queryFn).toHaveBeenCalledTimes(1)
  resolve('Updated')
  expect(await screen.findByText('Updated')).toBeVisible()
})

it('遵循新鲜度的 loader 在页面挂载前更新过期数据', async () => {
  const { navigate, queryFn, seedStale, observed } = setup('fresh')
  await screen.findByText('Home')
  seedStale()
  await navigate()
  expect(await screen.findByText('Updated')).toBeVisible()
  expect(queryFn).toHaveBeenCalledTimes(1)
  expect(queryFn).toHaveBeenCalledBefore(observed)
})

it('loader 查询失败进入路由错误页，重试成功后恢复页面', async () => {
  vi.spyOn(console, 'warn').mockImplementation(() => {})
  vi.spyOn(console, 'error').mockImplementation(() => {})
  const { navigate, queryFn } = setup()
  await screen.findByText('Home')
  queryFn.mockRejectedValueOnce(new Error('Failed'))
  await navigate()
  expect(await screen.findByText('500')).toBeVisible()
  expect(queryFn).toHaveBeenCalledTimes(1)
  fireEvent.click(screen.getByText('Retry'))
  expect(await screen.findByText('Updated')).toBeVisible()
  expect(queryFn).toHaveBeenCalledTimes(2)
})
