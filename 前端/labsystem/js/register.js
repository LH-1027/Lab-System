$(document).ready(function() {
      $('#registerForm').on('submit', function(e) {
        e.preventDefault();
        
        // UI 交互：禁用按钮防止重复点击
        const $btn = $('#submitBtn');
        const originalText = $btn.html();
        $btn.prop('disabled', true).html('<span class="spinner-border spinner-border-sm me-2"></span>正在创建...');

        const userData = {
          username: $('#regUsername').val(),
          password: $('#regPassword').val(),
          nickname: $('#regNickname').val(),
          email: $('#regEmail').val()
        };

        $.ajax({
          url: (typeof BASE_URL !== 'undefined' ? BASE_URL : '') + "/user/register",
          type: "POST",
          contentType: "application/json",
          data: JSON.stringify(userData),
          success: function(res) {
            if (res.code === 0) {
              // 成功反馈动画
              $btn.removeClass('btn-primary').addClass('btn-success').html('<i class="fas fa-check me-2"></i>注册成功！');
              setTimeout(() => {
                window.location.href = "login.html";
              }, 1200);
            } else {
              alert(res.message);
              $btn.prop('disabled', false).html(originalText);
            }
          },
          error: function() {
            alert("连接服务器失败，请检查网络");
            $btn.prop('disabled', false).html(originalText);
          }
        });
      });
    });