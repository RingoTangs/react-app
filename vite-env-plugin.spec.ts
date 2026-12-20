// @vitest-environment node
import { loadEnv } from 'vite'
import { expect, it, vi } from 'vitest'
import { viteEnvPlugin } from './vite-env-plugin.ts'

vi.mock('vite', () => ({ loadEnv: vi.fn() }))

async function configure(env: Record<string, string>) {
  vi.mocked(loadEnv).mockReturnValue(env)
  const { config } = viteEnvPlugin({ siteName: 'Template' })
  if (typeof config !== 'function') throw new Error('Missing config hook')
  const result = await config.call(
    {} as ThisParameterType<typeof config>,
    {},
    { mode: 'test', command: 'serve' },
  )
  return result?.define
}

it('仅注入声明的默认值', async () => {
  expect(await configure({ VITE_UNUSED: 'ignored' })).toEqual({
    'import.meta.env.VITE_SITE_NAME': '"Template"',
    'import.meta.env.VITE_ROUTER_HISTORY': '"browser"',
  })
})
it.each(['browser', 'hash'])('支持 %s 模式和自定义名称', async (mode) => {
  const name = 'App "demo"'
  const define = await configure({
    VITE_ROUTER_HISTORY: mode,
    VITE_SITE_NAME: `  ${name}  `,
  })
  expect(define?.['import.meta.env.VITE_SITE_NAME']).toBe(JSON.stringify(name))
  expect(define?.['import.meta.env.VITE_ROUTER_HISTORY']).toBe(
    JSON.stringify(mode),
  )
})
it.each([
  ['VITE_SITE_NAME', ''],
  ['VITE_SITE_NAME', '  '],
  ['VITE_ROUTER_HISTORY', 'other'],
])('拒绝非法配置 %s=%s', async (key, value) => {
  await expect(configure({ [key]: value })).rejects.toThrow(key)
})
