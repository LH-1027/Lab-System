package com.cyl.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;
import java.time.LocalDateTime;

/**
 * 用户实体类 - 对应数据库表 t_user
 */
@Data
@TableName("t_user")
public class User {

    @TableId(type = IdType.AUTO) // 声明主键且为自增
    private Integer id;

    private String username;

    private String password;

    private String nickname;

    private String email;

    private String role; // ADMIN 或 USER

    private LocalDateTime createTime;
}