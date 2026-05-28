package com.cyl.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.cyl.entity.Device;
import org.apache.ibatis.annotations.Mapper;

/**
 * 设备持久层接口
 */
@Mapper
public interface DeviceMapper extends BaseMapper<Device> {
    // 继承后已具备：insert, deleteById, updateById, selectPage 等方法
}
