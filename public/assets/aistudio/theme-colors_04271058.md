# MPOS Platform Web - 主题色配置文档

> **版本**：v1.0.0
> **主题入口**：`src/renderer/root.tsx` 的 `ConfigProvider`（antd v5 动态主题）
> **适用范围**：全项目所有页面与组件

---

## 1. 品牌主色 (Brand Primary)

| Token | 色值 | 用途 |
|-------|-------|------|
| `colorPrimary` | `#169d71` | 主按钮、激活菜单项、选中态、高亮勾选 |
| `colorLink` | `#169d71` | 超链接色，与主色保持一致 |

### 1.1 主色派生色板（antd 自动生成，共 10 级）

由 `@ant-design/colors` 的 `generate('#169d71')` 生成，与运行时实际渲染一致：

| 级别 | 色值 | antd 用途 |
|------|------|-----------|
| primary-1 | `#d1ded7` | 选中项浅底、轻提示背景 |
| primary-2 | `#a3d1bc` | 浅底悬浮态 |
| primary-3 | `#7ac4a4` | 浅底激活态 |
| primary-4 | `#54b890` | 主色边框、输入框聚焦边框 |
| **primary-5** | **`#33ab7f`** | **Hover 悬浮态** |
| **primary-6** | **`#169d71`** | **主色本体** |
| **primary-7** | **`#0b7857`** | **Active 点击态** |
| primary-8 | `#03523d` | 主色深文字 |
| primary-9 | `#002b21` | — |
| primary-10 | `#000504` | — |

> 输入框聚焦外发光、Menu 选中底色、链接悬浮色等均由该色板自动派生，无需单独配置。

---

## 2. 显式配置的 Layout 颜色

来源：`src/renderer/root.tsx` 的 `components.Layout`：

| Token | 色值 | 用途 |
|-------|-------|------|
| `siderBg` | `#ffffff` | 左侧边栏背景 |
| `bodyBg` | `#f3f5f7` | 工作区浅灰内容背景 |
| `headerBg` | `#ffffff` | 顶栏背景（默认模式） |

### 2.1 顶栏特殊模式（回首页）

来源：`src/renderer/authorized/components/app-header/index.tsx`：

| 元素 | 色值 |
|------|------|
| Header 背景 | `#169d71`（`showBackHome` 模式） |
| Header 文字 / 按钮文字 | `#ffffff` |
| 右侧操作区文字 | `#000000` |

### 2.2 登录页背景

来源：`src/renderer/sign/component.tsx`：

- 动态取 `TinyColor(token.colorPrimary).lighten(8)`，随主色自动变化，**未写死色值**。

---

## 3. 功能语义色（antd 默认值，未显式配置）

以下颜色未在项目中配置，走 antd v5 默认值：

| Token | 默认色值 | 用途 |
|-------|----------|------|
| `colorSuccess` | `#52c41a` | 成功态（保存成功、在线正常） |
| `colorWarning` | `#faad14` | 警告态（库存不足、风险提示） |
| `colorError` | `#ff4d4f` | 错误 / 危险态（删除、校验失败） |
| `colorInfo` | `#1677ff` | 信息态（antd 默认蓝，**未跟随主色**） |

---

## 4. 中性色体系（antd 默认值，未显式配置）

| Token | 默认色值 | 用途 |
|-------|----------|------|
| `colorText` | `rgba(0, 0, 0, 0.88)` | 主文字 |
| `colorTextSecondary` | `rgba(0, 0, 0, 0.65)` | 次要文字 |
| `colorTextTertiary` | `rgba(0, 0, 0, 0.45)` | 弱提示 / 占位符 |
| `colorBorder` | `#d9d9d9` | 控件边框（输入框、下拉框） |
| `colorBorderSecondary` | `#f0f0f0` | 分割线、表格边框 |
| `colorBgContainer` | `#ffffff` | 卡片、表格、输入框容器底色 |
| `colorBgLayout` | `#f5f5f5` | 布局底色（当前被 `bodyBg: #f3f5f7` 覆盖） |
| `borderRadius` | `4px` | 全局小圆角 |

---

## 5. 主题算法

- **`compactAlgorithm`（紧凑算法）**：全局启用，压缩控件内边距与尺寸，适配企业级高密度数据场景。
- 不使用 `darkAlgorithm`（无暗色模式）。

---

## 6. 遗留配置（antd v4 时代，当前不生效）

| 位置 | 配置 | 说明 |
|------|------|------|
| `project.config.js` | `@primary-color: '#38A28A'` | less 变量注入，antd v5 下不生效，**勿再参照** |

---

## 7. 硬编码主色清单（不受 ConfigProvider 控制）

以下位置直接写死 `#169d71`，**修改主题色时必须手动同步**：

| 模块 | 文件 | 处数 | 说明 |
|------|------|------|------|
| 全局 | `src/renderer/root.tsx` | 2 | `colorPrimary` / `colorLink` 定义处 |
| 布局 | `authorized/components/app-header/index.tsx` | 1 | 回首页模式顶栏背景 |
| 通用组件 | `common/components/empty-state/index.tsx` | 5 | 空状态 SVG 描边/填充 |
| 营销中心 | `market-center/views/card-setting/views/benefit-card/component.tsx` | 4 | 权益卡预览卡面背景 |
| 订单中心 | `order-center/views/pay-management/views/payment-code-setting/connect.store.model.tsx` | 3 | 连接门店弹窗边框/文字 |
| 商品中心 | `product-center/views/price-group/connect.store.model.tsx` | 3 | 连接门店弹窗边框/文字 |
| 商品中心 | `product-center/views/key-file-management/info.key.form.tsx` | 1 | 文字高亮 |
| 门店中心 | `store-center/views/staff-dept/edit.from.tsx` | 2 | Divider 分割线颜色 |
| 报表中心 | `report-center/views/store-overview-report/style.module.less` | 15 | 报表大屏样式 |
| 报表中心 | `report-center/views/store-operation-report/style.module.less` | 7 | 报表大屏样式 |
| 报表中心 | `report-center/views/store-overview-completion-analysis/style.module.less` | 3 | 报表大屏样式 |
| 报表中心 | `report-center/views/store-sales-report/style.module.less` | 2 | 报表大屏样式 |
| 报表中心 | `report-center/views/store-sales-report/component.tsx` | 1 | 图表色板 |
| 报表中心 | `report-center/views/hourly-sales-report/style.module.less` | 3 | 报表大屏样式 |
| 报表中心 | `report-center/views/store-overview-realtime-detail/style.module.less` | 1 | 报表大屏样式 |

### 7.1 图表衍生色板

`report-center/views/store-sales-report/component.tsx` 中的图表配色数组：

```ts
const colors = ['#169d71', '#9eb8a8', '#e1e6e1'];
```

`#9eb8a8`、`#e1e6e1` 为主色 `#169d71` 的配套浅色，仅用于图表渐变，如改主色需同步推导。

---

## 8. 主题配置（节选）

```tsx
// src/renderer/root.tsx
<ConfigProvider
  locale={locale}
  theme={{
    token: {
      colorPrimary: '#169d71',
      colorLink: '#169d71',
    },
    algorithm: [theme.compactAlgorithm],
    components: {
      Layout: {
        headerPadding: 20,
        siderBg: '#fff',
        bodyBg: '#f3f5f7',
        headerBg: '#fff',
      },
      Menu: {
        itemSelectedBg: '#e9f6f0',
        itemBorderRadius: 4,
        subMenuItemBorderRadius: 4,
      },
      Button: {
        defaultShadow: 'none',
        primaryShadow: 'none',
        dangerShadow: 'none',
      },
    },
  }}
>
```

## 9. 扁平化列表页面

来源：`src/renderer/authorized/style.module.less` 的 `.content`。为同层的搜索表单与表格应用独立白色卡片；带批量操作栏的设备列表通过 `data-list-card` 标记容器，让工具栏与表格共用列表卡片。满屏嵌入页与打印模板编辑页不挂载此样式作用域。

| 项目 | 配置 |
|------|------|
| 内容区域 | `#f3f5f7` 浅灰底 |
| 主内容区内边距 | 10px |
| 搜索与列表卡片 | `#ffffff`，4px 圆角，无阴影 |
| 卡片间距 | 12px |
| 卡片内边距 | 20px；960px 以下为 16px |
| 表头 | `#f7f9fa` 背景，40px 基础高度 |
| 普通数据行 | 46px 基础高度；图片、多行内容按需撑高 |
| 表格分隔线 | `#edf0f2` 水平细线 |
| 表格悬浮行 | `#fafcfb` |
| 侧栏选中底色 | `#e9f6f0` |

搜索卡片采用标签与控件左右排列，控件默认宽 200px、高 32px，字段横向间距 24px、行间距 16px。标签右对齐，按同页最长标签的实际文字宽度统一选用 84 / 112 / 140px；超过 140px 的标签自然换行，控件垂直居中。语言切换和条件变化会重新测量标签，折叠条件也参与测量，展开时标签列宽保持一致。

单品、套餐、商品模板和订单列表共用 `SearchFormLayout`：按所有字段、操作按钮和间距的实际宽度判断是否需要折叠。整行能放下时直接显示全部条件并隐藏展开按钮；需要多行时，默认显示第一行能容纳的条件并提供展开／收起。窗口、标签宽度或操作按钮变化时重新计算，展开与操作按钮跟随条件排列。

列表页统一使用 `src/components/auto-table` 的 `AutoTable`。搜索与统计区域按内容高度显示，列表卡片撑满主内容区的剩余高度；操作栏、表头与分页不随数据滚动，数据区超出可用高度时显示内部滚动条，数据较少或为空时卡片仍保持撑满。高度由弹性布局分配，搜索条件展开／收起、语言切换、分页尺寸变化及窗口缩放时自动适配，不依赖固定像素扣减。

高度约束仅作用于挂载主列表的容器链，组件卸载或切换至非表格展示时恢复原有布局。左右分栏保留排列方向和侧栏宽度；满屏嵌入、编辑表单、详情弹窗及图表报表不接入主列表的高度约束。
