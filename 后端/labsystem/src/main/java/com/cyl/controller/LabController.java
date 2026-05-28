package com.cyl.controller;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.cyl.entity.Lab;
import com.cyl.service.LabService;
import com.cyl.utils.Result;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/lab")
public class LabController {

    @Autowired
    private LabService labService;

    @GetMapping("/list")
    public Result list(@RequestParam(value = "current", defaultValue = "1") Integer current,
                       @RequestParam(value = "size", defaultValue = "10") Integer size,
                       @RequestParam(value = "name", required = false) String name) {
        Page<Lab> page = new Page<>(current, size);
        LambdaQueryWrapper<Lab> wrapper = new LambdaQueryWrapper<>();
        if (name != null && !name.isEmpty()) {
            wrapper.like(Lab::getLabName, name);
        }
        return Result.success(labService.page(page, wrapper));
    }

    @PostMapping("/add")
    public Result add(@RequestBody Lab lab) {
        return labService.save(lab) ? Result.success(null) : Result.error("添加失败");
    }

    @PutMapping("/update")
    public Result update(@RequestBody Lab lab) {
        return labService.updateById(lab) ? Result.success(null) : Result.error("修改失败");
    }

    @DeleteMapping("/delete/{id}")
    public Result delete(@PathVariable("id") Integer id) {
        return labService.removeById(id) ? Result.success(null) : Result.error("删除失败");
    }
}