package com.cyl.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.cyl.entity.User;
import com.cyl.mapper.UserMapper;
import com.cyl.service.UserService;
import com.cyl.utils.JwtUtil;
import com.cyl.utils.Result;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class UserServiceImpl extends ServiceImpl<UserMapper, User> implements UserService {

    @Override
    public Result login(String username, String password) {
        // 1. 根据用户名查询用户
        LambdaQueryWrapper<User> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(User::getUsername, username);
        User user = this.getOne(wrapper);

        // 2. 验证用户是否存在及密码是否匹配
        if (user == null || !user.getPassword().equals(password)) {
            return Result.error("用户名或密码错误");
        }

        // 3. 登录成功，准备载荷并生成 JWT
        Map<String, Object> claims = new HashMap<>();
        claims.put("userId", user.getId());
        claims.put("username", user.getUsername());
        claims.put("role", user.getRole());

        String token = JwtUtil.createToken(claims);

        // 4. 返回 Token 给前端
        Map<String, Object> resultMap = new HashMap<>();
        resultMap.put("token", token);
        resultMap.put("userInfo", user);

        return Result.success(resultMap);
    }

    @Override
    public Result register(User user) {
        // 1. 检查用户名是否已存在
        LambdaQueryWrapper<User> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(User::getUsername, user.getUsername());
        if (this.count(wrapper) > 0) {
            return Result.error("该用户名已被占用");
        }

        // 2. 保存新用户
        boolean saved = this.save(user);
        return saved ? Result.success(null) : Result.error("注册失败");
    }
}