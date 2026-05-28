/**
 * LabManager - 耗材管理模块逻辑 (增加分页功能)
 */

const consumableModal = new bootstrap.Modal('#consumableModal');
let currentPage = 1;
const pageSize = 10;

$(document).ready(() => {
    if (typeof checkLogin === 'function') checkLogin();
    const userStr = localStorage.getItem("user");
    if (userStr) {
        const user = JSON.parse(userStr);
        $('#userNameDisplay').text(user.nickname || user.username);
    }
    loadConsumables();
});

/**
 * 搜索触发器：回到第一页
 */
function searchConsumables() {
    currentPage = 1;
    loadConsumables();
}

/**
 * 加载耗材列表 (带分页参数)
 */
function loadConsumables() {
    const name = $('#consumableKeyword').val();
    
    $.get(BASE_URL + "/consumable/list", { 
        name: name,
        current: currentPage,
        size: pageSize
    }, function (res) {
        if (res.code === 0 && res.data) {
            let rows = '';
            let lowStock = 0;
            const records = res.data.records || [];

            records.forEach((item, index) => {
                const isLow = item.quantity <= item.threshold;
                if (isLow) lowStock++;

                rows += `
              <tr class="fade-in" style="animation-delay: ${index * 0.05}s">
                <td class="ps-4 fw-bold text-dark">${item.name}</td>
                <td><span class="badge bg-light text-secondary border-0 px-2 py-1">${item.specification || '-'}</span></td>
                <td>
                  <span class="fw-bold ${isLow ? 'text-danger' : 'text-dark'}">${item.quantity}</span> 
                  <small class="text-muted">${item.unit}</small>
                </td>
                <td>
                  <span class="status-badge ${isLow ? 'status-warning' : 'status-success'}">
                    <span class="dot" style="background: currentColor"></span>
                    ${isLow ? '需补货' : '充足'}
                  </span>
                </td>
                <td class="text-end pe-4">
                  <button class="btn-action btn btn-sm btn-light text-primary" onclick='openEditModal(${JSON.stringify(item)})'>
                    <i class="fas fa-edit"></i>
                  </button>
                  <button class="btn-action btn btn-sm btn-light text-danger" onclick="deleteConsumable(${item.id})">
                    <i class="fas fa-trash-alt"></i>
                  </button>
                </td>
              </tr>`;
            });

            $('#consumableTable').html(rows || '<tr><td colspan="5" class="text-center py-5 text-muted">无匹配结果</td></tr>');
            
            // 更新统计数据
            $('#totalConsumableTypes').text(res.data.total || 0);
            $('#lowStockCount').text(lowStock); // 注意：此处 lowStock 仅为当前页统计，若需全局统计建议后端提供字段
            
            // 更新分页 UI
            $('#paginationTotal').text(res.data.total || 0);
            renderPagination(res.data.pages, res.data.current);
            
        } else {
            $('#consumableTable').html('<tr><td colspan="5" class="text-center py-5 text-danger">同步失败</td></tr>');
        }
    });
}

/**
 * 渲染分页按钮
 */
function renderPagination(totalPages, current) {
    let html = '';
    
    // 上一页
    html += `<li class="page-item ${current <= 1 ? 'disabled' : ''}">
                <a class="page-link" href="javascript:void(0)" onclick="changePage(${current - 1})">上一页</a>
             </li>`;

    // 页码
    for (let i = 1; i <= totalPages; i++) {
        html += `<li class="page-item ${i === current ? 'active' : ''}">
                    <a class="page-link" href="javascript:void(0)" onclick="changePage(${i})">${i}</a>
                 </li>`;
    }

    // 下一页
    html += `<li class="page-item ${current >= totalPages ? 'disabled' : ''}">
                <a class="page-link" href="javascript:void(0)" onclick="changePage(${current + 1})">下一页</a>
             </li>`;

    $('#consumablePagination').html(html);
}

function changePage(page) {
    currentPage = page;
    loadConsumables();
}

function openAddModal() {
    $('#modalTitle').text("📦 耗材入库登记");
    $('#consumableForm')[0].reset();
    $('#conId').val("");
    consumableModal.show();
}

function openEditModal(data) {
    $('#modalTitle').text("📝 编辑耗材信息");
    $('#conId').val(data.id);
    $('#conName').val(data.name);
    $('#conSpec').val(data.specification);
    $('#conUnit').val(data.unit);
    $('#conQty').val(data.quantity);
    $('#conThreshold').val(data.threshold);
    $('#conRemark').val(data.remark || "");
    consumableModal.show();
}

function saveConsumable() {
    const id = $('#conId').val();
    const data = {
        id: id || null,
        name: $('#conName').val(),
        specification: $('#conSpec').val(),
        unit: $('#conUnit').val(),
        quantity: $('#conQty').val(),
        threshold: $('#conThreshold').val(),
        remark: $('#conRemark').val()
    };

    if (!data.name) { alert("请填写耗材名称"); return; }

    $.ajax({
        url: BASE_URL + (id ? "/consumable/update" : "/consumable/add"),
        type: id ? "PUT" : "POST",
        contentType: "application/json",
        data: JSON.stringify(data),
        success: (res) => {
            if (res.code === 0) {
                bootstrap.Modal.getInstance('#consumableModal').hide();
                loadConsumables();
            } else {
                alert(res.message);
            }
        }
    });
}

function deleteConsumable(id) {
    if (confirm("确定要永久移除该项耗材记录吗？")) {
        $.ajax({
            url: BASE_URL + "/consumable/delete/" + id,
            type: "DELETE",
            success: () => loadConsumables()
        });
    }
}

function logout() {
    if (confirm("确定退出登录？")) {
        localStorage.clear();
        window.location.href = "login.html";
    }
}