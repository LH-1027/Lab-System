$(document).ready(function () {
    $('#loginForm').on('submit', function (e) {
        e.preventDefault();

        // 添加按钮加载状态
        const $btn = $(this).find('button');
        const originalContent = $btn.html();
        $btn.prop('disabled', true).html('<span class="spinner-border spinner-border-sm me-2"></span>验证中...');

        $.ajax({
            url: (typeof BASE_URL !== 'undefined' ? BASE_URL : '') + "/user/login",
            type: "POST",
            contentType: "application/json",
            data: JSON.stringify({
                username: $('#username').val(),
                password: $('#password').val()
            }),
            success: function (res) {
                if (res.code === 0) {
                    localStorage.setItem("token", res.data.token);
                    localStorage.setItem("user", JSON.stringify(res.data.userInfo));

                    // 成功反馈
                    $btn.addClass('btn-success').html('<i class="fas fa-check me-2"></i>成功');
                    setTimeout(() => {
                        window.location.href = "dashboard.html";
                    }, 800);
                } else {
                    alert(res.message);
                    $btn.prop('disabled', false).html(originalContent);
                }
            },
            error: function () {
                alert("网络错误，请稍后再试");
                $btn.prop('disabled', false).html(originalContent);
            }
        });
    });
});