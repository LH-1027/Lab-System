package com.cyl.controller;

import com.cyl.entity.User;
import com.cyl.service.UserService;
import com.cyl.utils.Result;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/user")
public class UserController {

    @Autowired
    private UserService userService;

    /**
     * 登录接口
     */
    @PostMapping("/login")
    public Result login(@RequestBody User loginUser) {
        return userService.login(loginUser.getUsername(), loginUser.getPassword());
    }

    /**
     * 注册接口
     */
    @PostMapping("/register")
    public Result register(@RequestBody User user) {
        // 默认分配实验员角色
        user.setRole("USER");
        return userService.register(user);
    }
}
