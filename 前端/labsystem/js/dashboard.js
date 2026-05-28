/**
 * LabManager - 工作台核心逻辑
 */

$(document).ready(() => {
    // 1. 基础权限与身份检查
    if (typeof checkLogin === "function") {
        checkLogin();
    }
    
    // 2. 初始化用户信息显示
    const userJson = localStorage.getItem("user");
    if (userJson) {
        const user = JSON.parse(userJson);
        const displayName = user.nickname || user.username || "管理员";
        $('#welcomeName').text(displayName);
        $('#userNameDisplay').text(displayName);
    }

    // 3. 初始加载统计数据
    loadStats();
});

/**
 * 从服务器获取统计概览数据
 */
function loadStats() {
    $.ajax({
        url: BASE_URL + "/sys/stats",
        type: "GET",
        headers: { "Authorization": localStorage.getItem("token") },
        success: function(res) {
            if (res.code === 0) {
                const data = res.data;
                
                // 执行数字增长动画
                animateValue("totalDevices", 0, data.totalDevices || 0, 1000);
                animateValue("stockRate", 0, data.stockRate || 100, 1000, true); // 传true表示带%
                animateValue("warningCount", 0, data.warningCount || 0, 1000);
                animateValue("openLabs", 0, data.openLabs || 0, 1000);
                
                // 渲染预警列表
                renderAlerts(data.alerts);
            } else {
                showPlaceholderData();
            }
        },
        error: function() {
            // 接口未通时显示演示数据，方便前端调试
            console.warn("无法连接至服务器接口，切换至演示数据。");
            showPlaceholderData();
        }
    });
}

/**
 * 渲染右侧库存预警列表
 */
function renderAlerts(alerts) {
    const $list = $('#alertList');
    
    if (!alerts || alerts.length === 0) {
        $list.html(`
            <div class="text-center py-4">
                <div class="bg-success-soft rounded-circle d-inline-flex p-3 mb-2">
                    <i class="fas fa-check text-success"></i>
                </div>
                <p class="text-muted small mb-0">所有耗材库存充足</p>
            </div>
        `);
        return;
    }

    let html = '<div class="list-group list-group-flush">';
    alerts.forEach(item => {
        html += `
            <div class="list-group-item bg-transparent border-0 px-0 mb-2">
                <div class="d-flex justify-content-between align-items-center">
                    <div class="d-flex align-items-center">
                        <div class="bg-danger rounded-circle me-2" style="width:6px; height:6px;"></div>
                        <span class="small fw-600 text-dark">${item.name}</span>
                    </div>
                    <span class="badge rounded-pill bg-danger-soft text-danger small" style="font-size: 0.7rem;">
                        ${item.reason || '库存不足'}
                    </span>
                </div>
            </div>`;
    });
    html += '</div>';
    $list.html(html);
}

/**
 * 通用数字滚动动画函数
 * @param {string} id 元素ID
 * @param {number} start 起始值
 * @param {number} end 结束值
 * @param {number} duration 持续时间(ms)
 * @param {boolean} isPercent 是否显示百分比符号
 */
function animateValue(id, start, end, duration, isPercent = false) {
    const obj = document.getElementById(id);
    if (!obj) return;
    
    // 确保end是一个有效数字
    const finalValue = parseFloat(end) || 0;
    let startTimestamp = null;

    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const current = Math.floor(progress * (finalValue - start) + start);
        
        obj.innerHTML = current + (isPercent ? "%" : "");
        
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

/**
 * 接口异常或未连接时的演示数据填充
 */
function showPlaceholderData() {
    animateValue("totalDevices", 0, 124, 1000);
    animateValue("stockRate", 0, 88, 1000, true);
    animateValue("warningCount", 0, 5, 1000);
    animateValue("openLabs", 0, 12, 1000);
    
    $('#alertList').html(`
        <div class="alert alert-warning border-0 small p-2 mb-0">
            <i class="fas fa-exclamation-triangle me-1"></i> 离线模式：显示演示数据
        </div>
        <div class="mt-3">
            <div class="d-flex justify-content-between small mb-2">
                <span class="text-muted">无菌手套</span>
                <span class="text-danger">仅剩 2 盒</span>
            </div>
            <div class="d-flex justify-content-between small">
                <span class="text-muted">生理盐水</span>
                <span class="text-danger">低于阈值</span>
            </div>
        </div>
    `);
}

/**
 * 暴露给HTML调用的退出函数
 */
window.logout = function() {
    if(confirm('确认退出系统？')) {
        localStorage.clear();
        window.location.href = 'login.html';
    }
};