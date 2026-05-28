package com.cyl.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

@Data
@TableName("t_consumable")
public class Consumable {
    @TableId(type = IdType.AUTO)
    private Integer id;
    private String name;
    private String specification;
    private String unit;
    private Integer quantity;
    private Integer threshold;
    private String remark;
}
