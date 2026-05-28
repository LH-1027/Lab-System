package com.cyl.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.cyl.entity.Device;

/**
 * 设备管理 业务接口
 * 继承 IService 后，自动拥有了基础的 CRUD 方法定义
 */
public interface DeviceService extends IService<Device> {
    // 如果有复杂的业务逻辑（如：设备借出时的状态判断），可以在这里添加自定义方法
}
