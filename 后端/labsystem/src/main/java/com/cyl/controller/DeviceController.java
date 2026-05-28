package com.cyl.controller;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.cyl.entity.Device;
import com.cyl.service.DeviceService;
import com.cyl.utils.Result;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/device")
public class DeviceController {

    @Autowired
    private DeviceService deviceService;

    /**
     * 分页查询所有设备
     * 在 @RequestParam 中显式指定 value 值
     */
    @GetMapping("/list")
    public Result list(@RequestParam(value = "current", defaultValue = "1") Integer current,
                       @RequestParam(value = "size", defaultValue = "10") Integer size,
                       @RequestParam(value = "name", required = false) String name) {
        Page<Device> page = new Page<>(current, size);
        LambdaQueryWrapper<Device> wrapper = new LambdaQueryWrapper<>();
        if (name != null && !name.trim().isEmpty()) {
            wrapper.like(Device::getDeviceName, name);
        }
        try {
            return Result.success(deviceService.page(page, wrapper));
        } catch (Exception e) {
            e.printStackTrace();
            return Result.error("后端数据库查询出错：" + e.getMessage());
        }
    }

    /**
     * 添加设备
     */
    @PostMapping("/add")
    public Result add(@RequestBody Device device) {
        boolean saved = deviceService.save(device);
        return saved ? Result.success(null) : Result.error("添加失败");
    }

    /**
     * 修改设备
     */
    @PutMapping("/update")
    public Result update(@RequestBody Device device) {
        boolean updated = deviceService.updateById(device);
        return updated ? Result.success(null) : Result.error("修改失败");
    }

    /**
     * 删除设备
     * 核心修改：在 @PathVariable 中显式指定 "id"
     */
    @DeleteMapping("/delete/{id}")
    public Result delete(@PathVariable("id") Integer id) {
        boolean removed = deviceService.removeById(id);
        return removed ? Result.success(null) : Result.error("删除失败");
    }
}