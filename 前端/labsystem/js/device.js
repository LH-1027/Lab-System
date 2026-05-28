/**
 * LabManager - 设备管理模块逻辑
 */

let currentPage = 1;
const pageSize = 10;

$(document).ready(function() {
    if (typeof checkLogin === 'function') checkLogin();
    loadData();

    // 搜索回车绑定
    $('#keyword').on('keypress', function(e) {
        if (e.which === 13) searchData();
    });
});

function searchData() {
    currentPage = 1;
    loadData();
}

/**
 * 加载列表
 */
function loadData() {
    const name = $('#keyword').val();
    $.get(BASE_URL + "/device/list", { 
        name: name, 
        current: currentPage, 
        size: pageSize 
    }, function(res) {
        if (res.code === 0 && res.data) {
            let rows = '';
            const records = res.data.records || [];
            if (records.length === 0) {
                rows = `<tr><td colspan="6" class="text-center py-5 text-muted">未找到设备资产</td></tr>`;
            } else {
                records.forEach(d => rows += renderDeviceRow(d));
            }
            $('#deviceTable').html(rows);
            $('#totalCount').text(res.data.total || 0);
            renderPagination(res.data.pages, res.data.current);
        }
    });
}

/**
 * 保存设备 (包含状态更新)
 */
function saveDevice() {
    const id = $('#deviceId').val();
    const deviceName = $('#deviceName').val();
    
    if (!deviceName) {
        alert("请输入设备名称");
        return;
    }

    // 1. 处理日期 (LocalDate 严禁空字符串)
    let buyDateValue = $('#buyDate').val();
    if (!buyDateValue || buyDateValue.trim() === "") {
        buyDateValue = null; 
    }

    // 2. 处理 createUser (从缓存获取当前操作人)
    let creatorId = null;
    const userStr = localStorage.getItem("user");
    if (userStr) {
        const user = JSON.parse(userStr);
        creatorId = user.id; 
    }

    const data = {
        id: id ? parseInt(id) : null,
        deviceName: deviceName,
        deviceType: $('#deviceType').val(),
        price: parseFloat($('#price').val()) || 0,
        location: $('#location').val(),
        buyDate: buyDateValue, 
        remark: $('#remark').val(),
        createUser: creatorId, 
        status: parseInt($('#deviceStatus').val()) // 获取下拉框选中的状态值
    };

    // console.log("提交的 JSON 对象:", data);

    $.ajax({
        url: BASE_URL + (id ? "/device/update" : "/device/add"),
        type: id ? "PUT" : "POST",
        contentType: "application/json",
        data: JSON.stringify(data),
        success: function(res) {
            if(res.code === 0) {
                bootstrap.Modal.getInstance(document.getElementById('deviceModal')).hide();
                loadData();
            } else {
                alert("保存失败：" + res.message);
            }
        },
        error: function(xhr) {
            console.error("HTTP 错误详情:", xhr.responseText);
            alert("提交失败：请检查数据格式");
        }
    });
}

/**
 * 编辑回显
 */
function openEditModal(data) {
    $('#deviceForm')[0].reset();
    $('#deviceId').val(data.id);
    $('#deviceName').val(data.deviceName);
    $('#deviceType').val(data.deviceType);
    $('#price').val(data.price);
    $('#location').val(data.location);
    $('#buyDate').val(data.buyDate || ""); 
    $('#remark').val(data.remark);
    $('#deviceStatus').val(data.status); // 核心：回显设备状态
    
    $('#modalTitle').text("编辑资产档案");
    new bootstrap.Modal(document.getElementById('deviceModal')).show();
}

/**
 * 分页与渲染
 */
function renderPagination(totalPages, current) {
    let html = '';
    html += `<li class="page-item ${current <= 1 ? 'disabled' : ''}"><a class="page-link" href="javascript:void(0)" onclick="changePage(${current - 1})">上一页</a></li>`;
    for (let i = 1; i <= totalPages; i++) {
        html += `<li class="page-item ${i === current ? 'active' : ''}"><a class="page-link" href="javascript:void(0)" onclick="changePage(${i})">${i}</a></li>`;
    }
    html += `<li class="page-item ${current >= totalPages ? 'disabled' : ''}"><a class="page-link" href="javascript:void(0)" onclick="changePage(${current + 1})">下一页</a></li>`;
    $('#pagination').html(html);
}

function changePage(page) {
    currentPage = page;
    loadData();
}

function openAddModal() {
    $('#deviceForm')[0].reset();
    $('#deviceId').val("");
    $('#deviceStatus').val(1); // 新增时默认设为“在库”
    $('#modalTitle').text("注册新资产记录");
    new bootstrap.Modal(document.getElementById('deviceModal')).show();
}

function renderDeviceRow(d) {
    const statusConfig = { 
        0: { text: '报损', class: 'text-danger bg-danger-subtle' }, 
        1: { text: '在库', class: 'status-active' }, 
        2: { text: '借出', class: 'text-primary bg-primary-subtle' } 
    };
    const status = statusConfig[d.status] || { text: '未知', class: 'bg-secondary-subtle' };
    
    // 注意：这里的 JSON.stringify(d) 可能会因为包含特殊字符导致 HTML 语法错误，但在简单对象下可行
    // 生产环境下建议将数据挂载在 data-属性上
    return `
        <tr>
            <td><span class="asset-id">#${String(d.id).padStart(5, '0')}</span></td>
            <td>
                <span class="asset-name">${d.deviceName}</span>
                <span class="asset-loc"><i class="fas fa-map-marker-alt"></i>${d.location || '未记录'}</span>
            </td>
            <td><span class="badge bg-light text-dark border-0 px-3 py-2 rounded-pill">${d.deviceType || '通用'}</span></td>
            <td><span class="fw-800 text-dark">¥${d.price || '0'}</span></td>
            <td><span class="status-pill ${status.class}"><span class="status-dot"></span>${status.text}</span></td>
            <td>
                <div class="d-flex">
                    <button class="btn-action btn-edit" onclick='openEditModal(${JSON.stringify(d)})'><i class="fas fa-pen-nib"></i></button>
                    <button class="btn-action btn-del" onclick="deleteDevice(${d.id})"><i class="fas fa-trash-alt"></i></button>
                </div>
            </td>
        </tr>`;
}

function deleteDevice(id) {
    if (confirm("确定要移除该设备吗？")) {
        $.ajax({ url: BASE_URL + "/device/delete/" + id, type: "DELETE", success: () => loadData() });
    }
}