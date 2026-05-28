// 后端接口根地址
const BASE_URL = "http://localhost:8080/labsystem";

// 1. 全局配置：在每次发送请求前将 Token 放入 Header
$(document).ajaxSend(function(event, xhr, settings) {
    const token = localStorage.getItem("token");
    if (token) {
        xhr.setRequestHeader("Authorization", "Bearer " + token);
    }
});

// 2. 全局配置：处理 Token 过期或无权限的情况
$(document).ajaxError(function(event, jqXHR) {
    if (jqXHR.status === 401 || (jqXHR.responseJSON && jqXHR.responseJSON.message.includes("Token"))) {
        alert("登录已过期，请重新登录");
        localStorage.clear();
        window.location.href = "login.html";
    }
});

// 3. 页面访问权限检查
function checkLogin() {
    if (!localStorage.getItem("token")) {
        window.location.href = "login.html";
    }
}

// 4. 退出登录
function logout() {
    localStorage.clear();
    window.location.href = "login.html";
}