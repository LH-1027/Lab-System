package com.cyl.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

@Data
@TableName("t_lab")
public class Lab {
    @TableId(type = IdType.AUTO)
    private Integer id;
    private String labName;
    private String manager;
    private Integer capacity;
    private String building;
    private Integer status; // 0-维护中, 1-可用
    private String remark;
}