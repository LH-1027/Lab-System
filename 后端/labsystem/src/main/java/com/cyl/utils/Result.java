package com.cyl.utils;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Result {
    private Integer code;    // 0-成功, 1-失败
    private String message;  // 提示信息
    private Object data;     // 数据内容

    public static Result success(Object data) {
        return new Result(0, "操作成功", data);
    }

    public static Result error(String msg) {
        return new Result(1, msg, null);
    }
}