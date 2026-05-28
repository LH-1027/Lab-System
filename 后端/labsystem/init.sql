/*
 Navicat Premium Data Transfer

 Source Server         : localhost
 Source Server Type    : MySQL
 Source Server Version : 80042 (8.0.42)
 Source Host           : localhost:3306
 Source Schema         : lab_db

 Target Server Type    : MySQL
 Target Server Version : 80042 (8.0.42)
 File Encoding         : 65001

 Date: 29/12/2025 13:00:07
*/

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ----------------------------
-- Table structure for t_consumable
-- ----------------------------
DROP TABLE IF EXISTS `t_consumable`;
CREATE TABLE `t_consumable`  (
  `id` int NOT NULL AUTO_INCREMENT COMMENT '耗材主键ID',
  `name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '耗材名称',
  `specification` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '规格型号',
  `unit` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '单位(个、瓶、盒)',
  `quantity` int NULL DEFAULT 0 COMMENT '库存数量',
  `threshold` int NULL DEFAULT 10 COMMENT '低库存预警阈值',
  `remark` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 26 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of t_consumable
-- ----------------------------
INSERT INTO `t_consumable` VALUES (1, '一次性丁腈手套', 'M码', '盒', 50, 10, '蓝色，100只/盒');
INSERT INTO `t_consumable` VALUES (2, '一次性丁腈手套', 'L码', '盒', 45, 10, '蓝色，100只/盒');
INSERT INTO `t_consumable` VALUES (3, '玻璃烧杯', '250ml', '个', 4, 5, '高硼硅材质');
INSERT INTO `t_consumable` VALUES (4, '玻璃烧杯', '500ml', '个', 12, 5, '高硼硅材质');
INSERT INTO `t_consumable` VALUES (5, '移液枪头', '200ul', '架', 30, 10, '无菌，96支/架');
INSERT INTO `t_consumable` VALUES (6, '移液枪头', '1000ul', '架', 8, 10, '无菌，96支/架');
INSERT INTO `t_consumable` VALUES (7, '无水乙醇', '500ml', '瓶', 15, 5, '分析纯 AR');
INSERT INTO `t_consumable` VALUES (8, '异丙基酒精', '500ml', '瓶', 3, 5, '分析纯 AR');
INSERT INTO `t_consumable` VALUES (9, '生理盐水', '500ml', '瓶', 20, 10, '0.9%浓度');
INSERT INTO `t_consumable` VALUES (10, '培养皿', '90mm', '包', 40, 15, '10个/包，一次性');
INSERT INTO `t_consumable` VALUES (11, '离心管', '15ml', '包', 100, 20, '螺旋盖，50个/包');
INSERT INTO `t_consumable` VALUES (12, '离心管', '50ml', '包', 80, 20, '螺旋盖，25个/包');
INSERT INTO `t_consumable` VALUES (13, '试管刷', '大号', '把', 5, 2, '清洁必备');
INSERT INTO `t_consumable` VALUES (14, '滤纸', '11cm', '盒', 18, 5, '定性滤纸');
INSERT INTO `t_consumable` VALUES (15, 'pH试纸', '1-14全量程', '本', 50, 10, '精密级');
INSERT INTO `t_consumable` VALUES (16, '载玻片', '7101型', '盒', 22, 10, '50片/盒');
INSERT INTO `t_consumable` VALUES (17, '盖玻片', '18*18mm', '盒', 30, 10, '100片/盒');
INSERT INTO `t_consumable` VALUES (18, '记号笔', '黑色双头', '支', 15, 5, '耐酒精型');
INSERT INTO `t_consumable` VALUES (19, '石蜡封口膜', '4in x 125ft', '卷', 4, 2, 'Parafilm M');
INSERT INTO `t_consumable` VALUES (20, '擦镜纸', '100*150mm', '本', 60, 20, '用于光学镜头');

-- ----------------------------
-- Table structure for t_device
-- ----------------------------
DROP TABLE IF EXISTS `t_device`;
CREATE TABLE `t_device`  (
  `id` int NOT NULL AUTO_INCREMENT COMMENT '设备主键ID',
  `device_name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '设备名称',
  `device_type` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '设备分类',
  `price` decimal(10, 2) NULL DEFAULT 0.00 COMMENT '采购单价',
  `status` tinyint NULL DEFAULT 1 COMMENT '状态: 0-报损, 1-在库, 2-借出',
  `location` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '存放地点',
  `buy_date` date NULL DEFAULT NULL COMMENT '购买日期',
  `remark` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '备注信息',
  `create_user` int NULL DEFAULT NULL COMMENT '创建者ID',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 26 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = '设备信息表' ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of t_device
-- ----------------------------
INSERT INTO `t_device` VALUES (1, '奥林巴斯显微镜', '光学仪器', 12500.00, 1, '实验楼301', '2024-03-12', '教学用显微镜', 1);
INSERT INTO `t_device` VALUES (2, '数码示波器', '电子测量', 4500.00, 0, '物理实验室202', '2024-05-20', '普源精电100MHz', 1);
INSERT INTO `t_device` VALUES (3, '高速冷冻离心机', '生化设备', 35000.00, 2, '生命科学中心105', '2023-11-15', '借出至课题组A', 2);
INSERT INTO `t_device` VALUES (4, '恒温水浴锅', '加热设备', 1800.00, 1, '化学楼404', '2024-01-10', '四孔水浴', 1);
INSERT INTO `t_device` VALUES (5, '精密电子天平', '称重设备', 5600.00, 2, '化学楼404', '2024-02-15', '0.0001g精度', 3);
INSERT INTO `t_device` VALUES (6, '超净工作台', '净化设备', 8800.00, 1, '微生物室302', '2024-06-01', '单人垂直流', 1);
INSERT INTO `t_device` VALUES (7, 'PCR仪', '分析仪器', 42000.00, 0, '生化中心201', '2022-09-20', '主板损坏，报损待处理', 2);
INSERT INTO `t_device` VALUES (8, '直流稳压电源', '电源设备', 1200.00, 1, '电子实验室501', '2024-07-22', '30V 5A', 1);
INSERT INTO `t_device` VALUES (9, '信号发生器', '电子测量', 2800.00, 1, '电子实验室501', '2024-07-25', '任意波形', 3);
INSERT INTO `t_device` VALUES (10, '鼓风干燥箱', '干燥设备', 3200.00, 2, '材料室108', '2024-08-10', '内胆不锈钢', 1);
INSERT INTO `t_device` VALUES (11, '紫外可见分光光度计', '分析仪器', 15000.00, 0, '分析室306', '2024-04-05', '双光束', 2);
INSERT INTO `t_device` VALUES (12, '磁力搅拌器', '混合设备', 850.00, 1, '化学楼404', '2024-09-01', '带加热功能', 1);
INSERT INTO `t_device` VALUES (13, '万用表', '测试工具', 450.00, 2, '电子实验室501', '2024-09-10', '福禄克15B+', 4);
INSERT INTO `t_device` VALUES (14, '移液器套装', '手动工具', 3500.00, 1, '生物实验室102', '2024-10-12', '单通道10-1000ul', 1);
INSERT INTO `t_device` VALUES (15, '高压灭菌锅', '消毒设备', 7500.00, 1, '灭菌室101', '2024-03-20', '立式80L', 1);
INSERT INTO `t_device` VALUES (16, '旋转蒸发仪', '分离设备', 11000.00, 0, '合成室205', '2024-02-18', '借出给赵研究员', 3);
INSERT INTO `t_device` VALUES (17, '超低温冰箱', '存储设备', 52000.00, 1, '存储间B1', '2023-12-05', '-80度超低温', 1);
INSERT INTO `t_device` VALUES (18, '电泳仪电源', '电源设备', 2400.00, 1, '生化中心201', '2024-06-15', '高压电泳', 2);
INSERT INTO `t_device` VALUES (19, '分光计', '光学仪器', 3800.00, 2, '光学室203', '2024-01-20', '物理实验教学', 1);
INSERT INTO `t_device` VALUES (20, '酸度计', '分析仪器', 1200.00, 1, '分析室306', '2024-08-18', '便携式', 3);

-- ----------------------------
-- Table structure for t_lab
-- ----------------------------
DROP TABLE IF EXISTS `t_lab`;
CREATE TABLE `t_lab`  (
  `id` int NOT NULL AUTO_INCREMENT COMMENT '实验室ID',
  `lab_name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '实验室名称',
  `manager` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '负责人',
  `capacity` int NULL DEFAULT 0 COMMENT '容纳人数',
  `building` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '所属楼宇',
  `status` int NULL DEFAULT 1 COMMENT '状态: 0-维护中, 1-可用',
  `remark` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 26 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of t_lab
-- ----------------------------
INSERT INTO `t_lab` VALUES (1, '基础化学实验室', '张教授', 40, '实验1号楼', 1, '一楼东侧');
INSERT INTO `t_lab` VALUES (2, '有机化学实验室', '李老师', 30, '实验1号楼', 1, '二楼');
INSERT INTO `t_lab` VALUES (3, '分析化学实验室', '王研究员', 25, '实验1号楼', 1, '三楼');
INSERT INTO `t_lab` VALUES (4, '应用物理实验室', '赵博士', 35, '实验2号楼', 0, '配备示波器');
INSERT INTO `t_lab` VALUES (5, '光学实验室', '孙老师', 20, '实验2号楼', 1, '需遮光环境');
INSERT INTO `t_lab` VALUES (6, '电子线路实验室', '周教授', 45, '实验2号楼', 1, '五楼');
INSERT INTO `t_lab` VALUES (7, '普通生物实验室', '吴老师', 30, '生化实验楼', 1, '一楼');
INSERT INTO `t_lab` VALUES (8, '微生物培养室', '郑研究员', 15, '生化实验楼', 0, '设备维护中');
INSERT INTO `t_lab` VALUES (9, '基因工程实验室', '冯教授', 20, '生化实验楼', 1, '洁净区');
INSERT INTO `t_lab` VALUES (10, '计算机组成原理室', '陈老师', 60, '信息大楼', 1, '配备联想PC');
INSERT INTO `t_lab` VALUES (11, '人工智能实验室', '朱博士', 30, '信息大楼', 1, '配备GPU工作站');
INSERT INTO `t_lab` VALUES (12, '材料拉伸实验室', '魏老师', 15, '材料大楼', 0, '重型设备');
INSERT INTO `t_lab` VALUES (13, '热力学实验室', '韩教授', 25, '材料大楼', 1, '一楼');
INSERT INTO `t_lab` VALUES (14, '环境监测实验室', '尤老师', 30, '资源环境楼', 1, '二楼');
INSERT INTO `t_lab` VALUES (15, '地质标本室', '许教授', 50, '资源环境楼', 0, '展示用');
INSERT INTO `t_lab` VALUES (16, '流体力学实验室', '吕老师', 20, '土木工程楼', 1, '大型水槽');
INSERT INTO `t_lab` VALUES (17, '结构强度实验室', '张工', 12, '土木工程楼', 1, '地槽设备');
INSERT INTO `t_lab` VALUES (18, '虚拟现实实验室', '李博士', 25, '科技创新楼', 1, 'VR设备');
INSERT INTO `t_lab` VALUES (19, '机器人研发室', '王研究员', 20, '科技创新楼', 1, '开源硬件');
INSERT INTO `t_lab` VALUES (20, '学术交流演示厅', '办公室', 100, '行政楼', 1, '多媒体设备');

-- ----------------------------
-- Table structure for t_user
-- ----------------------------
DROP TABLE IF EXISTS `t_user`;
CREATE TABLE `t_user`  (
  `id` int NOT NULL AUTO_INCREMENT COMMENT '用户主键ID',
  `username` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '登录账号',
  `password` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '登录密码',
  `nickname` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '用户昵称',
  `email` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '电子邮箱',
  `role` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT 'USER' COMMENT '角色: ADMIN-管理员, USER-实验员',
  `create_time` datetime NULL DEFAULT CURRENT_TIMESTAMP COMMENT '注册时间',
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `uk_username`(`username` ASC) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 6 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = '用户信息表' ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Records of t_user
-- ----------------------------
INSERT INTO `t_user` VALUES (1, 'admin', '123456', '系统管理员', 'admin@lab.edu.cn', 'ADMIN', '2025-01-01 09:00:00');
INSERT INTO `t_user` VALUES (2, 'teacher_zhang', '123456', '张教授', 'zhang@lab.edu.cn', 'USER', '2025-01-02 10:30:00');
INSERT INTO `t_user` VALUES (3, 'teacher_li', '123456', '李老师', 'li@lab.edu.cn', 'USER', '2025-01-03 11:00:00');
INSERT INTO `t_user` VALUES (4, 'student_wang', '123456', '王同学', 'wang@stu.edu.cn', 'USER', '2025-01-04 14:20:00');
INSERT INTO `t_user` VALUES (5, 'student_zhao', '123456', '赵同学', 'zhao@stu.edu.cn', 'USER', '2025-01-05 15:45:00');

SET FOREIGN_KEY_CHECKS = 1;
