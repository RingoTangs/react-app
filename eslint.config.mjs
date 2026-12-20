import antfu from '@antfu/eslint-config'
import prettier from 'eslint-config-prettier'

// 按文件深度匹配返回 src 的相对路径，允许模块内部存在同名子目录。
const boundaries = {
  lib: 'App|app|routes|features|components',
  components: 'App|app|routes|features',
  features: 'App|app|routes',
  routes: 'App|app/router',
  app: 'features',
}

const restrictions = Object.entries(boundaries).flatMap(([layer, forbidden]) =>
  Array.from({ length: 8 }, (_, depth) => ({
    files: [`src/${layer}/${'*/'.repeat(depth)}*.{ts,tsx}`],
    ignores: ['**/*.{spec,test}.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              regex: `^(?:@/|(?:\\.\\./){${depth + 1}})(?:${forbidden})(?:/|\\.|$)`,
              caseSensitive: true,
              allowTypeImports: true,
              message: `${layer} 层禁止此依赖，请通过调用方传参或提取独立的公共能力。`,
            },
          ],
        },
      ],
    },
  })),
)

export default antfu({
  type: 'app',
  react: true,
  typescript: true,
  stylistic: false,
  formatters: false,
  gitignore: true,
  test: true,
  ignores: ['**/routeTree.gen.ts', '**/pnpm-lock.yaml'],
  rules: {
    'react-refresh/only-export-components': 'off',
  },
}).append(...restrictions, prettier)
