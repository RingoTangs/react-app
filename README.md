# React App Template

<p align="center">
  <strong>一个面向团队协作、可扩展前端应用的 React 工程模板。</strong>
</p>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white" />
  <img alt="Vite" src="https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white" />
  <img alt="TanStack Router" src="https://img.shields.io/badge/TanStack_Router-file--based-ff4154" />
  <img alt="TanStack Query" src="https://img.shields.io/badge/TanStack_Query-server_state-ff4154" />
  <img alt="Zustand" src="https://img.shields.io/badge/Zustand-v5-443e38" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-v4-06b6d4?logo=tailwindcss&logoColor=white" />
  <img alt="Vitest" src="https://img.shields.io/badge/Vitest-tested-6e9f18?logo=vitest&logoColor=white" />
  <img alt="pnpm" src="https://img.shields.io/badge/pnpm-10-f69220?logo=pnpm&logoColor=white" />
</p>

一个面向团队协作的 React 工程模板，基于 React 19、Vite 8、TanStack Router、TanStack Query、Tailwind CSS v4 和 Vitest 构建。模板保持运行时默认配置克制，并将应用装配、监控和传输层扩展点放入清晰边界。

## 为什么选择这个模板

- 明确划分 `App.tsx`、`app`、`routes`、`features` 与通用基础目录的职责边界。
- 内置面向生产的路由、服务端状态、错误兜底、格式化和测试默认规则。
- 集中维护项目文档，说明目录约定和依赖方向。
- 保持克制的运行时假设：显式导入、按 feature 管理集成能力、不使用泛化 `components/` 堆放目录。

## 快速开始

### 环境要求

- Node.js `^22.22.2`（推荐使用 `.nvmrc` 指定的版本）
- pnpm `10.24.0`

### 本地运行

```bash
pnpm install
pnpm dev
```

开发服务器运行在 `http://localhost:3000`。

## 基于模板创建新项目

1. 更新 `package.json` 中的名称、描述、作者、仓库、主页和问题追踪地址。替换首页仓库链接、根路由标题和描述、`public/favicon*`，检查许可证并保留适用的版权声明。
2. 修改 `vite.config.ts` 的默认站点名称。可选配置见 [.env.example](.env.example)，本地覆盖时复制为 `.env.local`。默认配置可以直接启动。
3. 按下表移除可选示例。保留根路由、404、RouterPending、RouterError、QueryClient 和隔离的路由及缓存测试。
4. 删除路由后，先运行 `pnpm dev` 等待路由树重新生成并停止开发服务器，或直接运行 `pnpm exec vite build`。确认生成文件已更新后再执行 `pnpm check` 和 `pnpm build`，避免类型检查引用已删除的路由。提交时包含生成文件。
5. 配置部署前缀和路由模式。使用 Browser History 时配置服务器 SPA fallback，静态托管可选择 Hash History。不使用 GitHub Pages 时删除 `.github/workflows/deploy-pages.yml`，保留独立 CI。

| 示例         | 清理方式                                                                                                                   |
| ------------ | -------------------------------------------------------------------------------------------------------------------------- |
| Counter      | 删除首页导入和组件，再删除 `src/features/example-counter`                                                                  |
| Posts        | 删除首页导入和组件，再删除 `src/features/example-posts`                                                                    |
| Loading Demo | 删除首页入口及 `src/routes/loading.tsx`                                                                                    |
| Error Demo   | 删除首页入口及 `src/routes/error.tsx`                                                                                      |
| 演示测试     | 删除 `router.spec.tsx` 中「首页演示路由」分组内对应的测试。两个示例都移除时删除整个分组、未使用的导入和 `reportError` Mock |

保留 RootShell、History、404、加载反馈、错误恢复、Query 缓存和通用组件测试。它们不依赖演示路径，无需修改测试路由或全局类型。

### 替换团队配置

`@ringotangs/tsconfig` 提供应用和工具的 TypeScript 基础选项。替换时同时调整两个子项目的 `extends`，保留路径别名和测试文件检查范围。`@ringotangs/react-theme` 管理主题和首屏初始化，替换时同步调整 App 的 Provider、Vite 插件和根元素深色类名。

## 脚本

```bash
pnpm dev          # 启动 Vite 开发服务器
pnpm build        # 执行类型检查并生成生产构建
pnpm preview      # 本地预览生产构建
pnpm test         # 单次运行 Vitest，适合本地验证和 CI
pnpm lint         # 运行 ESLint
pnpm lint:fix     # 应用 ESLint 自动修复
pnpm format       # 检查 Prettier 格式
pnpm format:fix   # 使用 Prettier 重写文件
pnpm typecheck    # 运行 TypeScript 项目检查
pnpm check        # lint + format + typecheck + test
pnpm check:fix    # 应用本地 lint 和格式化修复
```

需要 watch 模式时，运行 `pnpm exec vitest`。

## 持续集成

[PR 检查](.github/workflows/ci.yml) 使用冻结的锁文件和严格 peer 依赖检查，执行 `pnpm check`、生产构建并验证生成路由树没有未提交差异。ESLint 检查主要模块间的静态导入边界，动态导入和业务职责仍需代码审查。

## GitHub Pages 部署

项目通过 [deploy-pages.yml](.github/workflows/deploy-pages.yml) 部署到 GitHub Pages。推送到 `main` 分支时会自动运行，也可以在 GitHub Actions 页面手动触发。

部署地址为 <https://ringotangs.github.io/react-app/>。工作流会根据 GitHub Pages 返回的路径通过 Vite 的 `--base` 参数设置部署前缀，并使用 hash 路由，页面地址形如 `https://ringotangs.github.io/react-app/#/loading`。

首次部署或在 fork 中使用时，需要在仓库的 **Settings → Pages → Build and deployment** 中将 **Source** 设置为 **GitHub Actions**。本地使用 `vite.config.ts` 中的插件参数作为默认配置，GitHub Pages 工作流通过 `--base` 覆盖部署路径，通过环境变量覆盖路由模式。

## 环境变量

`vite.config.ts` 通过 `viteEnvPlugin({ siteName: 'React App Template' })` 配置站点名称，`siteName` 必填且无默认值。可选参数 `routerHistory` 默认为 `browser`，对应 `VITE_ROUTER_HISTORY`；站点名称对应 `VITE_SITE_NAME`。根目录 `vite-env-plugin.ts` 负责环境变量读取、覆盖、默认值补齐和 Zod 校验，无需 `.env` 即可启动和构建。

可通过命令行或 CI 环境变量，以及被 Git 忽略的 `.env.local`、`.env.production` 等文件覆盖插件参数提供的默认值。进程环境变量优先于环境文件；环境文件按 Vite 的 mode 加载规则处理。解析后的配置通过 `define` 注入 `import.meta.env`，HTML 标题使用 Vite 原生 `%VITE_SITE_NAME%` 替换，与 React 共用同一份配置。站点名称使用普通文本；HTML 替换不提供特殊字符转义。

部署路径统一在 `vite.config.ts` 的 `base` 中配置，默认值为 `/`；构建时可通过 `pnpm build --base /react-app/` 覆盖。Vite 将解析后的路径暴露为 `import.meta.env.BASE_URL`，browser 路由读取此值作为 TanStack Router `basepath`，hash 路由保持 `/`。推荐使用 `/` 或 `/react-app/` 形式的路径。使用子路径和 browser 路由时，静态服务器必须在相同前缀提供构建产物，并将该前缀下的页面路由回退到对应的 `index.html`。

`VITE_ROUTER_HISTORY` 接受 `browser` 或 `hash`，默认使用 `browser`。Browser history 提供 `/loading` 形式的 URL，并要求静态服务器为页面路由提供 SPA fallback；hash history 提供 `/#/loading` 形式的 URL，不要求页面路由 fallback。与子路径组合时，hash URL 形如 `/react-app/#/loading`，部署前缀不会在 Hash 中重复。切换 history 不会迁移已有 URL 或浏览器书签。

未提供上述变量时使用默认值；显式提供空值或非法的路由模式时，Vite 会立即终止启动或构建。所有 `VITE_*` 变量都会写入浏览器可访问的前端产物，因此不能存放密钥。修改这些值后需要重新构建。部署需要不同配置时，应在构建阶段注入对应值；若需要运行时切换环境，再按实际需求设计 `/config.js` 或 `/env.json` 等运行时配置机制。

## 项目结构

```text
public/
├── favicon.svg                 # 浅色模式 SVG favicon
├── favicon.png                 # 浅色模式 PNG favicon
├── favicon_light.svg           # 深色模式 SVG favicon
└── favicon_light.png           # 深色模式 PNG favicon

types/
├── tanstack-router.d.ts        # TanStack Router 类型注册
└── vite-env.d.ts               # Vite 环境变量类型

test/
└── setup.dom.ts                # Vitest 与 Testing Library 测试初始化

src/
├── main.tsx                    # React DOM 启动入口
├── App.tsx                     # providers 和开发工具装配
├── styles/                     # 全局样式与主题变量
│   ├── index.css               # Tailwind CSS 和全局基础样式入口
│   └── theme.css               # 主题变量与 Tailwind 主题映射
│
├── app/                        # 当前应用的配置、初始化和集成
│   ├── queryClient.ts          # Provider 与 Router 共用的 QueryClient
│   ├── reportError.ts          # 独立的错误上报集成点
│   └── router/                 # TanStack Router 配置与应用级集成
│       ├── index.ts            # App 装配所需的受控公共接口
│       ├── router.tsx          # Router 实例与全局默认策略
│       ├── RouterError.tsx     # 路由错误恢复
│       ├── RouterPending.tsx   # Router 原生 pending 加载界面
│       └── routeTree.gen.ts    # 生成的路由树；不要手动编辑
│
├── routes/                     # TanStack 文件路由
│   ├── __root.tsx              # 根路由 context 类型、默认 head 和 shell
│   ├── $.tsx                   # 未知 URL 的 404 页面及元信息
│   ├── error.tsx               # demo error 路由
│   ├── loading.tsx             # Router 加载反馈演示路由
│   └── index.tsx               # / 路由
│
├── features/                   # 按业务域组织的产品或 demo 能力
│   ├── example-counter/        # demo Zustand 共享状态 feature
│   │   ├── model/
│   │   └── ui/
│   └── example-posts/          # demo server-state feature
│       ├── api/
│       ├── hooks/
│       ├── model/
│       └── ui/
│
├── assets/                     # 由应用代码 import 的共享媒体资源
├── components/                 # 产品无关的通用 UI 组件
│   ├── Button.tsx              # 原生通用按钮组件
│   ├── Button.spec.tsx         # 按钮组件测试
│   ├── GeneralError.tsx        # 通用错误页面
│   └── NotFound.tsx            # 通用 404 页面
└── lib/                        # 通用工具函数
    ├── date.ts
    └── sleep.ts
```

### 目录边界

- `App.tsx` 负责 Provider 和开发工具组合；`app` 管理应用配置、QueryClient 和 Router 初始化、错误上报及应用级集成组件。
- `routes` 负责 URL 到页面的映射，可包含简单静态页面和 feature 组合；业务逻辑、数据访问和复杂页面放在 `features`。
- `features` 负责业务或 demo 能力。新增真实产品行为时，优先按业务域放到这里。
- `components` 负责通用 UI，`lib` 负责通用工具，`assets` 负责共享导入资源。当前 `Button` 基于原生按钮、`cva` 和 `cn` 实现，不绑定具体 UI 组件库。这些通用模块不应依赖 `App.tsx`、`app`、`routes` 或 `features`。
- `public` 负责不经过 Vite import、需要固定公开 URL 的静态文件。
- `types` 负责 repo 级 ambient declarations。不要在 `src` 下散落全局 `.d.ts` 文件。
- `app/router/routeTree.gen.ts` 由 TanStack Router 生成，输出路径在 Vite 插件配置中指定，不要手动编辑。

Features 和通用代码不能导入应用环境配置；如需环境派生值，应通过 feature 公共接口或通用工具参数传入。

Provider 在 `App.tsx` 中组合，而不是作为 feature 面向的公共 API。如果某个 provider 暴露 feature 会消费的通用能力，应按需将 provider、hooks 和 types 放到 `src/<capability>`，例如 `src/theme` 或 `src/i18n`；auth 等业务能力则放到 `features/<domain>`，再由 `App.tsx` 统一装配。不要预先创建空目录。

模板将应用级共享 QueryClient 注入 Router context，保留后续扩展 loader 的能力；当前文章示例仅在首页通过 PostsPreview 展示，不提供独立文章页面或 loader 预取示例。

### 依赖方向

```mermaid
flowchart TD
  App["App.tsx<br/>Provider 与开发工具组合"]
  TanStack["app 初始化模块<br/>QueryClient、Router 与生成路由树"]
  AppSupport["app 独立支持模块<br/>reportError"]
  Routes["routes<br/>URL 映射与加载编排"]
  Features["features<br/>业务能力"]
  Common["components / lib / assets<br/>产品无关基础模块"]
  ProviderCapability["src/&lt;capability&gt; 或 features/&lt;domain&gt;<br/>provider 支撑的公共能力"]

  App --> TanStack
  TanStack --> Routes
  TanStack --> Common
  App --> ProviderCapability
  Routes --> Features
  Routes --> AppSupport
  Features --> Common
  ProviderCapability --> Common

  Common -. 禁止 .-> App
  Common -. 禁止 .-> Routes
  Common -. 禁止 .-> Features
  Features -. 禁止 .-> App
  Features -. 禁止 .-> TanStack
  Common -. 禁止 .-> TanStack
  Features -. 禁止 .-> AppSupport
  Common -. 禁止 .-> AppSupport
```

- `components`、`lib` 和 `assets` 是通用基础层，必须独立于 `App.tsx`、`app`、`routes` 和 `features`。
- `App.tsx` 引用 `app` 的实例来组合 Provider；`app` 不提供顶层聚合入口，内聚子模块可以通过显式导出提供受控公共接口。
- 路由 head 可以直接读取 `VITE_SITE_NAME`，路由也可以导入独立的 `app/reportError`；但不得在运行时导入 Router 单例、生成路由树或 `App.tsx`，避免循环依赖。路由测试可以导入生成路由树，创建隔离的测试 Router。
- `routes` 负责编排 URL 行为和加载流程、组合 feature，也可实现简单静态页面。
- `features` 可以依赖通用基础模块和其他 feature 的公共 API，但不能依赖应用入口或 `app` 模块。
- Provider 支撑的公共能力应从按需创建的 `src/<capability>` 或公共 feature API 暴露，再由 `App.tsx` 装配。

### Feature 模块约定

Feature 模块从小开始，按需要增长。使用 `ui/` 放 feature 自己拥有的组件和页面分区，`api/` 放 feature 专属数据访问，`model/` 放领域类型、schema、query keys 或局部状态，`hooks/` 放 feature 专属 React hooks，`lib/` 放只服务当前 feature 的纯工具函数，`constants/` 放 feature 私有常量，`assets/` 放由 feature 代码 import 的 feature 自有图片、视频、SVG 或其他媒体资源。

```text
src/features/<feature-name>/
├── ui/
├── api/
├── model/
├── hooks/
├── lib/
├── assets/
└── constants/
```

不要默认创建空目录。只有当 feature 中确实有对应代码时才新增目录。Feature 专属请求应放在所属 feature 下；只有当项目真正需要通用传输层或 generated SDK 时，才引入共享请求基础设施。

`example-counter` 展示 Zustand 共享客户端状态：store 放在 feature 的 `model` 内，计数展示和操作组件分别按需订阅状态或操作，不通过 props 传递。所有 Counter 共享计数，从 0 开始，重置回 0；组件重新挂载保留计数，刷新页面后恢复为 0，不做持久化。`example-posts` 展示 TanStack Query 异步数据管理，按 feature 的实际复杂度增加目录即可。

组件局部状态仍使用 `useState`；需要跨组件共享的客户端状态使用 Zustand，并放在所属 feature 内；服务端数据及缓存使用 TanStack Query，不重复存入 Zustand。无需为此创建顶层 `store` 目录。

### 资产放置规则

`public/` 用于 favicon、PWA icon、SEO 图片，以及需要固定公开 URL 的文件。`src/assets/` 用于产品无关、被多个模块 import，并由 Vite 处理的图片、视频、SVG 或其他媒体资源。`src/features/<feature>/assets/` 用于 feature 私有媒体资源。如果某个 SVG 应作为可复用 React 图标组件使用，未来引入图标层时应放到 `src/components/icons/`。

### 导出与公共 Feature

Barrel export 只用于有意维护的稳定公共边界。`src/app/router/index.ts` 通过显式导出提供受控公共接口；`src/components` 和 `src/lib` 从具体模块导入，不提供聚合入口。不要创建 `src/app/index.ts`，也不要为了缩短导入路径新增 `src/features/index.ts`、route 文件 barrel 或 feature 子目录 barrel。

公共业务能力仍然放在 `src/features/<domain>`，不要放进通用基础目录。典型例子包括 `auth`、`current-user`、`permissions` 和 `notifications`。只有当某个 feature 明确需要向多个模块暴露稳定公共 API 时，才添加 `src/features/<feature>/index.ts`；它只应导出公共组件、hooks、类型和共享 query options，不导出私有 endpoint、测试或实现细节。

首页直接从各 feature 的 UI 文件导入 Counter 和 PostsPreview，不为单个组件增加转导出入口。请求函数、query keys、query options 和 hooks 保留为模块内部实现。路由测试可直接模拟内部请求函数，不为测试扩大公共 API。

### 日期工具

`lib/date.ts` 提供常用日期格式化，并导出已配置 UTC、时区插件的 `dayjs` 和格式常量 `dayPatterns`。

```ts
import { dayjs, formatDate, formatDateTime, formatTime } from '@/lib/date'

formatDate('2026-09-16') // '2026-09-16'
formatDateTime(new Date(2026, 8, 16, 14, 30, 5)) // '2026-09-16 14:30:05'
formatTime(dayjs.utc('2026-09-16T14:30:05Z')) // '14:30:05'
formatDate(null) // ''
```

参数必传，但允许值为 `undefined` 或 `null`；空值、空白字符串和解析无效的日期返回空字符串，不默认显示当前时间。数字按毫秒时间戳处理，`0` 也是有效值。普通输入使用本地时区，Day.js 对象保留自身 UTC 或时区设置，原对象不会被修改。

这些函数沿用 Day.js 默认解析，不用于严格日期校验。自定义格式、时区转换等复杂需求直接使用 `dayjs`，不额外封装。

### 数据请求

模板不内置共享 HTTP client。请求函数放在所属 feature 的 `api`，query keys 和 query options 放在 `model`，React Query hooks 放在 `hooks`，loading、error、empty、success 状态由 feature `ui` 处理。

```text
src/features/example-posts/
├── api/getPosts.ts             # feature 自己维护的请求函数
├── hooks/usePostsQuery.ts      # React Query 绑定
├── model/queryOptions.ts       # feature 内部查询配置
├── model/queryKeys.ts          # query key 工厂
├── model/types.ts              # 领域类型
└── ui/PostsPreview.tsx         # 首页使用的查询状态预览组件
```

未来需要 loader 预取时，再通过 feature 公共接口暴露 query options，让 loader 和组件复用查询 key 与缓存。

不要新增顶层 `src/api`。不要在 React 组件、hooks 或 route 文件中直接调用 `fetch`；如果有真实后端，再把网络访问放在 feature 的 `api` 文件中。当真实后端集成需要 baseURL、认证、重试、OpenAPI、ky、Axios 或 RPC client 时，再基于项目需求设计传输层。

### Routes 与 Feature 页面

页面级业务组件应放在 `features/<feature-name>/ui`。路由文件可包含简单静态页面和 feature 组合，以及路由语义：路径映射、路由参数、search schema、loader、guard、redirect，以及路由级 pending 或 error 行为。

```tsx
import { createFileRoute } from '@tanstack/react-router'
import { UserListPage } from '@/features/users/ui/UserListPage'

export const Route = createFileRoute('/users')({
  component: UserListPage,
})
```

模板首页作为局部组件放在 `src/routes/index.tsx`，直接导入 Counter 和 PostsPreview 的 UI 文件进行组合。出现独立业务逻辑或复杂页面后，再提取为 feature。

`routes/loading.tsx` 在首页入口关闭预加载，并使用局部 `blocking` 策略，让重复访问也等待 1500ms。该 loader 展示 Router 的全局加载反馈：站内慢导航、直接访问或整页重载均由 Router 显示 pending 加载界面。`routes/error.tsx` 只负责触发和验证路由错误边界，不再承担加载反馈演示。

通用错误页 `GeneralError` 和 404 页面 `NotFound` 放在 `components`，可以使用 Router 能力提供返回上一页和返回首页操作，但不依赖应用初始化模块。业务专属错误页面仍放在所属 feature。

`routes/$.tsx` 承接未知 URL，复用 `components/NotFound` 并声明专属 404 标题和描述。Router 的 `defaultNotFoundComponent` 为已匹配路由主动抛出 `notFound()` 等情况提供默认 404 界面，不额外覆盖路由元信息。通配路由只负责客户端 404 展示，不会自动让服务器返回 HTTP 404。

`routes/__root.tsx` 保留根路由 context 类型、默认 head 和 shell；shell 负责渲染 `HeadContent`，并在路由标题提交后移除静态启动标题。全局 pending、错误页、404 和错误上报默认策略集中在 `app/router/router.tsx`。

### Router 与 React Query 协作

`app/queryClient.ts` 导出一个 QueryClient 单例。`App.tsx` 将它传给 `QueryClientProvider`，Router 通过 `context.queryClient` 把同一实例交给 loader。Router 默认按导航意图预加载，`defaultPreloadStaleTime: 0` 允许再次执行 loader。是否需要发起请求由 Query 根据缓存和查询策略决定。

按页面对数据的依赖程度选择加载方式。以下示例共用 feature 的 `postsQueryOptions()`，请求函数和查询键都留在 feature 内。

**组件独立查询**。首页的 `PostsPreview` 通过 `usePostsQuery()` 调用 `useQuery(postsQueryOptions())`，自行展示加载状态和重试入口。查询失败不影响首页其他模块。本地示例数据使用 `networkMode: 'always'` 和 `refetchOnReconnect: false`，离线时也能读取，重连时无需刷新。接入真实 HTTP 请求时移除这两个选项，恢复默认网络策略。

**进入页面前确保有数据**。如果可以接受已有缓存，在 loader 中使用以下写法。没有缓存时等待查询完成，有缓存时即使过期也直接复用。组件仍使用原始查询选项，挂载后可按自身的新鲜度策略在后台刷新。

```tsx
const loader = async ({ context }) => {
  await context.queryClient.query({
    ...postsQueryOptions(),
    staleTime: 'static',
  })
}
```

**进入页面前等待过期数据更新**。直接调用 `queryClient.query(postsQueryOptions())` 会遵循查询的新鲜度设置。若再次进入已加载的路由也必须等待刷新，给该路由的 loader 设置 `blocking`。

```tsx
const loader = {
  staleReloadMode: 'blocking',
  handler: async ({ context }) => {
    await context.queryClient.query(postsQueryOptions())
  },
}
```

### 错误兜底

路由级 render error、loader error 和 route match error 应使用 TanStack Router `errorComponent` 处理。Router 通过 `defaultErrorComponent` 接入 `RouterError`，由它为 `components/GeneralError` 提供调用 `router.invalidate()` 的重试按钮，通过 `defaultNotFoundComponent` 使用 `components/NotFound`，并在 `defaultOnCatch` 中调用 `reportError` 上报捕获到的错误。

各路由可以单独配置 `errorComponent`、`notFoundComponent` 和 `onCatch`，覆盖对应的全局默认值。局部 `onCatch` 不会自动叠加执行 `defaultOnCatch`；需要保留错误上报时，应显式调用 `reportError`。

`reportError(error)` 是监控接入点，尚未配置实际监控服务：当前仅在开发环境输出日志，生产环境不执行上报。生产监控应在 `src/app/reportError.ts` 中接入。

Posts 示例通过 `refetch()` 在组件内重试，后台刷新失败时保留缓存结果（包括空列表）。页面必需的查询在 loader 中用 `await` 等待，让失败传递到路由错误边界。

`queryClient.invalidateQueries()` 用于标记匹配的查询缓存失效。`router.invalidate()` 会重新运行路由加载流程，但不会自动清除 Query 缓存。

路由和 loader 失败应通过 `router.invalidate()` 重试，从而重新运行当前 loaders 并重置 route error boundary。如果 query 使用 suspense 或 `throwOnError`，应先通过 `useQueryErrorResetBoundary()` 协调 query 重试，再 invalidate router。

需要 feature 内部局部失败兜底时可按需安装 `react-error-boundary`，例如某个 widget 失败但页面其他区域仍可用。不要在 root route 中用通用 `react-error-boundary` 包裹 `<Outlet />`，因为它不拥有 TanStack Router 的 route match 生命周期。事件回调、定时器和未处理 Promise 中的错误不能依赖 ErrorBoundary，必须在调用点使用 `try/catch` 或 `.catch()` 处理。

## 模板默认规则

Router 使用 `RouterPending` 作为默认 pending 组件：等待 150ms 后显示，显示后至少保留 300ms，显示时机与生命周期由 Router 管理。首次加载和站内慢导航统一替换等待中的路由区域，不使用额外全屏遮罩、导航进度条或同步 store。该反馈只覆盖 Router 管理的等待，业务请求继续使用 feature 内的局部加载状态。

- Router 和 React Query devtools 使用依赖提供的标准入口，在非开发环境自动返回空内容并由构建工具裁剪。
- 模板全局使用显式导入；例如 `cva()` 这类 helper 应在使用处显式导入。
- SVG 和 XML 文件通过 `@prettier/plugin-xml` 使用 Prettier XML parser 格式化。
- React Query 使用保守默认值：`staleTime: 30s`、`gcTime: 5m`、query `retry: 1`、mutation `retry: 0`、`refetchOnWindowFocus: false`、`refetchOnReconnect: true`。

## 开发规则

### 主题颜色

模板支持 `light`、`dark` 和跟随系统的 `system` 模式。`src/styles/index.css` 是应用导入的全局样式入口，负责加载 Tailwind CSS、动画工具、主题样式和全局基础样式；颜色等 CSS variables 与 `@theme inline` 映射定义在 `src/styles/theme.css` 中。`App.tsx` 直接使用 `@ringotangs/react-theme` 的 `ThemeProvider` 管理用户选择、持久化、系统主题监听和根元素的 `.dark` class 与 `colorScheme`。Vite 配置中的 `reactTheme()` 插件自动注入首屏初始化脚本，在 React 启动前恢复主题，避免首屏闪烁。

Provider 和首屏脚本均使用包默认配置：默认模式为 `system`，localStorage 存储键为 `theme`，深色类名为 `dark`。组件需要消费主题时，直接从 `@ringotangs/react-theme` 导入 `useTheme` 和相关类型，无需本地包装模块。已有 `theme` 键中的偏好继续生效，其他存储键中的偏好不会自动迁移。

组件使用 `bg-background`、`bg-card`、`text-foreground`、`text-muted-foreground` 和 `bg-primary` 等语义类。修改主题时优先调整 CSS variables；Router pending 加载图标复用主色。

## 许可证

本项目采用 [MIT 许可证](./LICENSE)，Copyright (c) 2026 RingoTangs。
