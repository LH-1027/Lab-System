package com.cyl.config;

import org.springframework.web.servlet.support.AbstractAnnotationConfigDispatcherServletInitializer;

/**
 * 取代 web.xml 的启动配置类
 */
public class AppInitializer extends AbstractAnnotationConfigDispatcherServletInitializer {

    // 加载非 Web 层的配置（数据源、MyBatis、Service）
    @Override
    protected Class<?>[] getRootConfigClasses() {
        return new Class[]{MyBatisConfig.class};
    }

    // 加载 Web 层配置（Controller、拦截器）
    @Override
    protected Class<?>[] getServletConfigClasses() {
        return new Class[]{WebConfig.class};
    }

    // 配置 DispatcherServlet 拦截的路径
    @Override
    protected String[] getServletMappings() {
        return new String[]{"/"}; // 拦截所有请求
    }
}
