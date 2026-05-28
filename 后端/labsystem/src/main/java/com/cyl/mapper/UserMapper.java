package com.cyl.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.cyl.entity.User;
import org.apache.ibatis.annotations.Mapper;

/**
 * 用户持久层接口
 * 继承 BaseMapper 即可获得常用的 CRUD 功能
 */
@Mapper
public interface UserMapper extends BaseMapper<User> {
    // 如有自定义 SQL 查询可在此扩展
}
