import {
  createMemoryHistory,
  createRootRoute,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { GeneralError } from './GeneralError'

async function setup(props: React.ComponentProps<typeof GeneralError> = {}) {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
  const router = createRouter({
    history: createMemoryHistory(),
    routeTree: createRootRoute({
      component: () => <GeneralError {...props} />,
    }),
  })
  render(<RouterProvider router={router} />)
  await screen.findByRole('alert')
}

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

it('默认显示错误和首页按钮，隐藏不可用操作', async () => {
  await setup()
  expect(screen.getByText('500')).toBeVisible()
  expect(screen.getByText('Back to Home')).toBeVisible()
  expect(screen.queryByText('Retry')).toBeNull()
  expect(screen.queryByText('Go Back')).toBeNull()
})
it('透传容器属性并处理重试', async () => {
  const retry = vi.fn()
  await setup({
    id: 'error',
    'aria-label': 'Failure',
    className: 'custom',
    onRetry: retry,
    ...{ 'data-testid': 'panel' },
  })
  const panel = screen.getByTestId('panel')
  expect(panel).toHaveAttribute('id', 'error')
  expect(panel).toHaveAttribute('aria-label', 'Failure')
  expect(panel).toHaveClass('custom', 'min-h-svh')
  fireEvent.click(screen.getByText('Retry'))
  expect(retry).toHaveBeenCalledTimes(1)
})
it('精简模式只展示提示', async () => {
  await setup({ minimal: true, onRetry: vi.fn() })
  expect(screen.queryByText('500')).toBeNull()
  expect(screen.queryByRole('button')).toBeNull()
})
