package com.cyl.controller;

import com.cyl.entity.Consumable;
import com.cyl.service.ConsumableService;
import com.cyl.service.DeviceService;
import com.cyl.service.LabService;
import com.cyl.utils.Result;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.*;

@RestController
@RequestMapping("/sys")
public class SystemController {

    @Autowired
    private DeviceService deviceService;
    @Autowired
    private ConsumableService consumableService;
    @Autowired
    private LabService labService;

    @GetMapping("/stats")
    public Result getStats() {
        Map<String, Object> data = new HashMap<>();
        // 1. 设备总数
        long totalDevices = deviceService.count();
        data.put("totalDevices", totalDevices);
        // 2. 待维护设备 (假设状态 0 为异常)
        long warningCount = deviceService.query().eq("status", 0).count();
        data.put("warningCount", warningCount);
        // 3. 开放实验室 (假设状态 1 为开放)
        long openLabs = labService.query().eq("status", 1).count();
        data.put("openLabs", openLabs);
        // 4. 耗材预警逻辑
        List<Consumable> lowStockItems = consumableService.query()
                .apply("quantity <= threshold").list();
        List<Map<String, String>> alerts = new ArrayList<>();
        for (Consumable item : lowStockItems) {
            Map<String, String> alert = new HashMap<>();
            alert.put("name", item.getName());
            alert.put("reason", "库存低至: " + item.getQuantity());
            alerts.add(alert);
        }
        data.put("alerts", alerts);
        // 5. 库存健康度计算
        long totalConsumables = consumableService.count();
        int stockRate = totalConsumables == 0 ? 100 :
                (int) (((double)(totalConsumables - lowStockItems.size()) / totalConsumables) * 100);
        data.put("stockRate", stockRate);

        return Result.success(data);
    }
}