package com.cyl.config;

import com.cyl.interceptor.JwtInterceptor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.*;

@Configuration
@EnableWebMvc
@ComponentScan("com.cyl") // 扫描所有组件（Controller, Service等）
public class WebConfig implements WebMvcConfigurer {

    // 静态资源放行：允许访问前端 HTML/JS/CSS
    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        registry.addResourceHandler("/static/**").addResourceLocations("/static/");
        registry.addResourceHandler("/*.html").addResourceLocations("/");
    }

    // 跨域配置：解决前后端分离开发的跨域问题
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/**")
                .allowedOriginPatterns("*") // Spring 6 建议使用 allowedOriginPatterns
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(true) // 允许携带凭证
                .maxAge(3600);
    }

    // 在 WebConfig 类中添加以下内容
    @Autowired
    private JwtInterceptor jwtInterceptor;

    @Override
    public void addInterceptors(InterceptorRegistry registry) {
        registry.addInterceptor(jwtInterceptor)
                .addPathPatterns("/**")        // 拦截所有请求
                .excludePathPatterns(
                        "/user/login",             // 放行登录
                        "/user/register",          // 放行注册
                        "/static/**",              // 放行静态资源
                        "/*.html"                  // 放行HTML页面
                );
    }
}