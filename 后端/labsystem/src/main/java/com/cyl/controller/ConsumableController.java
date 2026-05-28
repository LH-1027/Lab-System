package com.cyl.controller;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.cyl.entity.Consumable;
import com.cyl.service.ConsumableService;
import com.cyl.utils.Result;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/consumable")
public class ConsumableController {

    @Autowired
    private ConsumableService consumableService;

    @GetMapping("/list")
    public Result list(@RequestParam(value = "current", defaultValue = "1") Integer current,
                       @RequestParam(value = "size", defaultValue = "10") Integer size,
                       @RequestParam(value = "name", required = false) String name) {
        Page<Consumable> page = new Page<>(current, size);
        LambdaQueryWrapper<Consumable> wrapper = new LambdaQueryWrapper<>();
        if (name != null && !name.isEmpty()) {
            wrapper.like(Consumable::getName, name);
        }
        return Result.success(consumableService.page(page, wrapper));
    }

    @PostMapping("/add")
    public Result add(@RequestBody Consumable consumable) {
        return consumableService.save(consumable) ? Result.success(null) : Result.error("添加失败");
    }

    @PutMapping("/update")
    public Result update(@RequestBody Consumable consumable) {
        return consumableService.updateById(consumable) ? Result.success(null) : Result.error("修改失败");
    }

    @DeleteMapping("/delete/{id}")
    public Result delete(@PathVariable("id") Integer id) {
        return consumableService.removeById(id) ? Result.success(null) : Result.error("删除失败");
    }
}