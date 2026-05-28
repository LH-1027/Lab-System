# 实验室管理系统 (Lab System)

## 📌 项目简介

本项目是一款为高校及科研机构打造的**实验室管理系统** 。由于传统的“纸质登记+人工盘点”模式无法满足现代化、高效的管理需求，本系统通过数字化转型，实现了实验室资产、耗材及空间信息的全数字化录入、检索与管理，并有效解决了资产流向不明、库存预警滞后、实验室预约冲突等痛点 。  

项目采用**前后端分离**架构，是一次完整的全栈开发实践 。  

## 🛠️ 技术栈选型

本系统后端基于现代 Java 技术栈，前端采用现代响应式 UI 框架，具体选型如下 ：  

| **分类**     | **技术组件**          | **说明**                                                   |
| ------------ | --------------------- | ---------------------------------------------------------- |
| **后端框架** | Spring 6 (Spring MVC) | 核心容器与 Web 控制层，采用纯 Java Config 配置（零 XML）   |
| **ORM 框架** | MyBatis-Plus          | 简化 CRUD 操作，提供强大的条件构造器（LambdaQueryWrapper） |
| **数据库**   | MySQL 8.0             | 关系型数据库，存储用户、设备、耗材及实验室数据             |
| **连接池**   | Druid                 | 阿里巴巴开源的高性能数据库连接池                           |
| **安全认证** | JWT (JJWT)            | JSON Web Token，实现无状态的身份验证与登录拦截             |
| **前端框架** | Bootstrap 5           | 响应式 UI 框架，配合 CSS3 动画实现现代化毛玻璃界面         |
| **构建工具** | Maven                 | 依赖管理与项目构建                                         |

## 🗄️ 数据库设计

系统遵循**第三范式**设计，主键统一采用 `AUTO_INCREMENT` 递增策略，核心包含以下 4 张主要数据表 ：  

### 1. 用户表 (`t_user`)

**核心字段**：`username`, `password`, `role`   

**设计逻辑**：存储用户登录凭证，通过 `role` 字段区分 `ADMIN`（管理员）和 `USER`（实验员） 。  

### 2. 设备表 (`t_device`)

**核心字段**：`device_name`, `price`, `status`, `buy_date`   

**设计逻辑**：管理固定资产。其中 `status` 字段使用数字字典：`0`-报损，`1`-在库，`2`-借出 。  

### 3. 耗材表 (`t_consumable`)

**核心字段**：`name`, `quantity`, `threshold`   

**设计逻辑**：引入动态阈值 `threshold` 字段。当库存量 `quantity <= threshold` 时，自动触发系统预警，实现精细化库存管理 。  

### 4. 实验室表 (`t_lab`)

**核心字段**：`lab_name`, `capacity`, `status`   

**设计逻辑**：管理物理空间，通过 `status` 字段控制实验室是否对外开放 。  

## 📂 项目目录结构

项目遵循标准的 Maven Web 项目结构与 MVC 分层思想 ：  

### 后端结构 (`/labsystem`)

```
src/main/java/com/cyl
│
├── config            # 全注解配置包（取代传统 XML）
│   ├── AppInitializer      # 替代 web.xml，初始化 DispatcherServlet
│   ├── WebConfig           # Web层配置（注册拦截器、CORS、静态资源映射）
│   └── MyBatisConfig       # 数据源与持久层配置（Druid、MP 分页插件）
│
├── controller        # Web 控制层（遵循 RESTful 风格，返回统一 Result 对象）
├── entity            # 实体类层（结合 Lombok @Data 和 MP 注解）
├── interceptor       # 拦截器包（JwtInterceptor 实现无状态登录鉴权）
├── mapper            # 数据持久层 DAO（继承 BaseMapper）
├── service           # 业务逻辑接口层
│   └── impl          # 业务逻辑实现层（继承 MP 的 ServiceImpl）
└── utils             # 工具类包（JwtUtil 生成/解析 Token，Result 统一响应）
```

注：`src/main/resources` 目录下包含 `db.properties` 数据库连接配置文件 。  

### 前端结构 (`/labsystem`)

```
├── html/             # 视图页面（login.html, dashboard.html, device.html 等）
├── css/              # 样式资源（毛玻璃特效、动画及响应式布局样式）
└── js/               # 脚本逻辑
    ├── auth.js       # 全局 Ajax 拦截器（自动携带 Token）及权限校验
    └── *.js          # 各模块具体的业务交互逻辑（device.js, consumable.js 等）
```

注：由于系统采用前后端分离模式，HTML5 页面直接由浏览器加载，并通过 Ajax 异步渲染数据 。  

## 🚀 核心模块功能与代码体现

### 1. 用户认证模块 (JWT Token)

**业务流程**：用户登录成功后生成 Token，前端将其存储于 `localStorage` 。后续的所有 HTTP 请求均在 Header 中携带 Token，后端拦截器拦截并校验其有效性 。  

**关键实现 (JwtInterceptor.java)** ：  

```java
public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) throws Exception {
    // 1. 放行 OPTIONS 请求（处理跨域预检）
    if ("OPTIONS".equals(request.getMethod())) {
        response.setStatus(HttpServletResponse.SC_OK);
        return true;
    }
    // 2. 从请求头获取 token
    String token = request.getHeader("Authorization");
    // 3. 校验逻辑
    if (token != null && !token.isEmpty() && token.startsWith("Bearer ")) {
        token = token.substring(7);
        // 验证 token 是否有效
        Claims claims = JwtUtil.parseToken(token);
        if (claims != null) {
            // 校验通过，可以将用户信息存入 request 方便 Controller 使用
            request.setAttribute("userClaims", claims);
            return true;
        }
    }
    // 校验失败（Token为空、解析失败、过期等），返回JSON错误信息
    response.setContentType("application/json;charset=utf-8");
    Result result = Result.error("未登录或 Token 已过期，请重新登录");
    response.getWriter().print(new ObjectMapper().writeValueAsString(result));
    return false;
}
```

### 2. 设备资产管理模块

**业务流程**：支持设备的入库、编辑、逻辑删除以及基于设备名称的模糊查询（分页展示） 。  

**关键实现 (DeviceController.java)**：

```java
@GetMapping("/list")
public Result list(@RequestParam(value = "current", defaultValue = "1") Integer current,
                    @RequestParam(value = "size", defaultValue = "10") Integer size,
                    @RequestParam(value = "name", required = false) String name) {
    Page<Device> page = new Page<>(current, size);
    LambdaQueryWrapper<Device> wrapper = new LambdaQueryWrapper<>();
    if (name != null && !name.trim().isEmpty()) {
        wrapper.like(Device::getDeviceName, name);
    }
    try {
        return Result.success(deviceService.page(page, wrapper));
    } catch (Exception e) {
        return Result.error("后端数据库查询出错：" + e.getMessage());
    }
}
```

### 3. 智能库存预警模块

**业务流程**：系统自动扫描耗材表，比对库存量与预警阈值，在仪表盘动态生成缺货提醒 。  

**关键实现 (StatsController.java)**：

```java
@GetMapping("/stats")
public Result getStats() {
    Map<String, Object> data = new HashMap<>();
    // 1. 设备总数
    data.put("totalDevices", deviceService.count());
    // 2. 待维护设备（假设状态为0）
    data.put("warningCount", deviceService.query().eq("status", 0).count());
    // 3. 开放实验室（假设状态1为开放）
    data.put("openLabs", labService.query().eq("status", 1).count());

    // 4. 耗材预警逻辑
    List<Consumable> lowStockItems = consumableService.query().apply("quantity <= threshold").list();
    List<Map<String, String>> alerts = new ArrayList<>();
    for (Consumable item : lowStockItems) {
        Map<String, String> alert = new HashMap<>();
        alert.put("name", item.getName());
        alert.put("reason", "库存低至: " + item.getQuantity());
        alerts.add(alert);
    }
    data.put("alerts", alerts);

    // 5. 库存健康度计算
    Long totalConsumables = consumableService.count();
    int stockRate = totalConsumables == 0 ? 100 : (int) (((double) (totalConsumables - lowStockItems.size()) / totalConsumables) * 100);
    data.put("stockRate", stockRate);

    return Result.success(data);
}
```

## 🎨 界面与交互设计

**整体风格**：系统采用 Bootstrap 5 构建，整体风格为“现代化毛玻璃（Glassmorphism）”设计 。  

**配色与特效**：以 Indigo (`#6366f1`) 为主色调，背景辅以动态流体球（Blobs Animation），手写 CSS 丰富了科技感 。  

**导航与交互**：顶部为固定导航栏，表单操作均采用模态框（Modal）悬浮展示，避免页面频繁跳转，大幅提升了用户体验 。  

## 💡 技术难点与创新方案

| **难点问题**              | **解决方案**                                                 | **代码体现**                                                 |
| ------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------ |
| **Spring 6 纯 Java 配置** | 摒弃繁琐的 `web.xml`，使用 Servlet 3.0+ 规范的 Java 配置类，实现真正的“零 XML”后端架构 。 | `AppInitializer.java` 类继承配置启动容器 。                  |
| **MyBatis-Plus 分页失效** | MP 在 3.4+ 版本后需要显式配置拦截器，且需指定数据库类型，否则分页失效 。 | 在 `MyBatisConfig.java` 中配置 `MybatisPlusInterceptor` 并添加 `PaginationInnerInterceptor(DbType.MYSQL)` 。 |
| **前后端跨域 (CORS)**     | 前后端分离架构下，浏览器安全策略会默认拦截 AJAX 跨域请求 。  | 在 `WebConfig.java` 中重写 `addCorsMappings`，设置 `allowedOriginPatterns("*")` 。 |
| **无状态登录鉴权**        | Session 在分布式下难以共享，且服务器内存压力大 。            | 采用 **JWT** 方案。登录发放 Token，前端存入 `localStorage`，后端通过 `JwtInterceptor` 拦截器解析 Header 验证身份 。 |

## ⚠️ 存在的问题与未来优化

目前系统仍存在以下缺陷，也是后续版本迭代的重点优化方向 ：  

1. **权限控制粒度粗**：目前仅在数据库区分了 `ADMIN/USER` 角色，但后端接口未做细粒度的 `@PreAuthorize` 方法级权限控制 。  
2. **并发安全保障不足**：在耗材领用（扣减库存）时，未实现**乐观锁（Optimistic Locking）**，高并发下可能出现库存超卖现象 。  
3. **数据校验缺失**：目前主要依赖前端 HTML5 校验，后端 Entity 层缺乏 `@Valid` 等强校验机制，存在接口被绕过的风险 。  
