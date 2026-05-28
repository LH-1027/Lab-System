package com.cyl.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * 设备实体类 - 对应数据库表 t_device
 */
@Data
@TableName("t_device")
public class Device {

    @TableId(type = IdType.AUTO)
    private Integer id;

    private String deviceName;

    private String deviceType;

    private BigDecimal price;

    /**
     * 状态: 0-报损, 1-在库, 2-借出
     */
    private Integer status;

    private String location;

    @JsonFormat(pattern = "yyyy-MM-dd") // 显式指定格式
    private LocalDate buyDate;

    private String remark;

    private Integer createUser; // 关联创建者 ID
}