package com.cyl.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.cyl.entity.Consumable;
import com.cyl.mapper.ConsumableMapper;
import com.cyl.service.ConsumableService;
import org.springframework.stereotype.Service;

@Service
public class ConsumableServiceImpl extends ServiceImpl<ConsumableMapper, Consumable> implements ConsumableService {
}