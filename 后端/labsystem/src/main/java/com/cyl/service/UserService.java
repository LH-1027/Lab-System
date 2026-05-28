package com.cyl.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.cyl.entity.User;
import com.cyl.utils.Result;

import java.util.Map;

public interface UserService extends IService<User> {
    // 登录业务，成功返回 Token
    Result login(String username, String password);

    // 注册业务
    Result register(User user);
}
