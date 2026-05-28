package com.cyl.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.cyl.entity.Device;
import com.cyl.mapper.DeviceMapper;
import com.cyl.service.DeviceService;
import org.springframework.stereotype.Service;

/**
 * 设备管理 业务实现类
 * 继承 ServiceImpl<Mapper, Entity> 是 MyBatis-Plus 的标准写法
 */
@Service
public class DeviceServiceImpl extends ServiceImpl<DeviceMapper, Device> implements DeviceService {

    // 这里可以直接使用 baseMapper 来调用持久层方法
    // 也可以通过 super 自动实现 DeviceController 中调用的 list, save, update, remove 等方法
}
