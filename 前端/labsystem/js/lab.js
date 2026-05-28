/**
 * LabManager - 实验室管理模块逻辑
 */

let currentPage = 1;
const pageSize = 10;

$(document).ready(() => {
    if (typeof checkLogin === 'function') checkLogin();
    loadLabs();
});

/**
 * 搜索功能
 */
function searchLabs() {
    currentPage = 1; // 搜索时重置回第一页
    loadLabs();
}

/**
 * 分页加载数据
 */
function loadLabs() {
    const name = $('#searchLab').val();
    
    $.get(BASE_URL + "/lab/list", { 
        name: name,
        current: currentPage,
        size: pageSize
    }, function (res) {
        if (res.code === 0 && res.data) {
            let rows = '';
            const records = res.data.records || [];
            
            if (records.length === 0) {
                rows = '<tr><td colspan="6" class="text-center py-5 text-muted">未找到相关实验室信息</td></tr>';
            } else {
                records.forEach((item, index) => {
                    const statusClass = item.status === 1 ? 'status-active' : 'status-inactive';
                    const statusText = item.status === 1 ? '开放使用' : '闭馆维护';

                    rows += `
                        <tr class="fade-in-row" style="animation-delay: ${index * 0.05}s">
                            <td class="ps-4">
                                <div class="fw-bold text-dark">${item.labName}</div>
                                <div class="small text-muted">ID: LAB-${String(item.id).padStart(3, '0')}</div>
                            </td>
                            <td>
                                <div class="d-flex align-items-center">
                                    <div class="avatar-placeholder me-2"><i class="fas fa-user"></i></div>
                                    <span class="fw-600">${item.manager || '待指派'}</span>
                                </div>
                            </td>
                            <td><span class="badge bg-light text-dark border fw-bold">${item.capacity} 人</span></td>
                            <td><i class="fas fa-location-dot text-primary me-1 opacity-50"></i>${item.building || '-'}</td>
                            <td><span class="status-pill ${statusClass}">${statusText}</span></td>
                            <td class="text-end pe-4">
                                <button class="btn-action me-1" onclick='openEditModal(${JSON.stringify(item)})'><i class="fas fa-edit"></i></button>
                                <button class="btn-action text-danger" onclick="deleteLab(${item.id})"><i class="fas fa-trash-alt"></i></button>
                            </td>
                        </tr>`;
                });
            }
            $('#labTable').html(rows);
            
            // 更新统计与分页
            $('#totalCount').text(res.data.total || 0);
            renderPagination(res.data.pages, res.data.current);
            
        } else {
            $('#labTable').html('<tr><td colspan="6" class="text-center py-5 text-danger">数据同步失败</td></tr>');
        }
    });
}

/**
 * 动态渲染分页控件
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

    $('#labPagination').html(html);
}

function changePage(page) {
    currentPage = page;
    loadLabs();
}

/**
 * 其余保存、删除、弹窗逻辑保持不变
 */
function openAddModal() {
    $('#labForm')[0].reset();
    $('#labId').val("");
    $('#labRemark').val("");
    $('#modalTitle').text("🏛️ 登记新实验室空间");
    new bootstrap.Modal('#labModal').show();
}

function openEditModal(data) {
    $('#modalTitle').text("📝 修改实验室配置");
    $('#labId').val(data.id);
    $('#labName').val(data.labName);
    $('#labManager').val(data.manager);
    $('#labCapacity').val(data.capacity);
    $('#labBuilding').val(data.building);
    $('#labStatus').val(data.status);
    $('#labRemark').val(data.remark || "");
    new bootstrap.Modal('#labModal').show();
}

function saveLab() {
    const id = $('#labId').val();
    const data = {
        id: id || null,
        labName: $('#labName').val(),
        manager: $('#labManager').val(),
        capacity: $('#labCapacity').val(),
        building: $('#labBuilding').val(),
        status: $('#labStatus').val(),
        remark: $('#labRemark').val()
    };
    if (!data.labName) return alert("请输入实验室名称");

    $.ajax({
        url: BASE_URL + (id ? "/lab/update" : "/lab/add"),
        type: id ? "PUT" : "POST",
        contentType: "application/json",
        data: JSON.stringify(data),
        success: (res) => {
            if (res.code === 0) {
                bootstrap.Modal.getInstance('#labModal').hide();
                loadLabs();
            } else {
                alert(res.message);
            }
        }
    });
}

function deleteLab(id) {
    if (confirm("确定要永久注销该实验室空间记录吗？")) {
        $.ajax({
            url: BASE_URL + "/lab/delete/" + id,
            type: "DELETE",
            success: () => loadLabs()
        });
    }
}