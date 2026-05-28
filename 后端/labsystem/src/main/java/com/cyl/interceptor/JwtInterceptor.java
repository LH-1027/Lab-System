package com.cyl.interceptor;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.cyl.utils.JwtUtil;
import com.cyl.utils.Result;
import io.jsonwebtoken.Claims;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

import java.io.PrintWriter;

@Component
public class JwtInterceptor implements HandlerInterceptor {

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) throws Exception {
        // 1. 放行 OPTIONS 请求（处理跨域预检）
        if ("OPTIONS".equals(request.getMethod())) {
            response.setStatus(HttpServletResponse.SC_OK);
            return true;
        }
        // 2. 从请求头获取 token
        String token = request.getHeader("Authorization");
        //System.out.println("原始 Authorization = " + token);

        // 3. 校验逻辑
        if (token != null && !token.isEmpty()) {
            if (token.startsWith("Bearer ")) {
                token = token.substring(7);
            }
            //System.out.println("处理后的 token = " + token);
            // 验证 token 是否有效
            Claims claims = JwtUtil.parseToken(token);
            if (claims != null) {
                // 校验通过，可以将用户信息存入 request 方便 Controller 使用
                request.setAttribute("userClaims", claims);
                return true;
            }
        }

        // 4. 校验失败（Token为空、解析失败、过期等），返回 JSON 错误信息
        //System.err.println("拦截器拦截：请求路径 " + request.getRequestURI() + " Token无效或缺失");

        response.setContentType("application/json;charset=utf-8");
        Result result = Result.error("未登录或 Token 已过期，请重新登录");
        String json = new ObjectMapper().writeValueAsString(result);
        PrintWriter out = response.getWriter();
        out.print(json);
        out.flush();
        return false;
    }
}