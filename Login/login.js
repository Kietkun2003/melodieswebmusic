const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!email || !password) {
    alert("Vui lòng nhập Email và Mật khẩu");
    return;
  }

  const storedUser = localStorage.getItem("user");

  if (!storedUser) {
    alert("Chưa có tài khoản. Vui lòng đăng ký trước!");
    return;
  }

  const user = JSON.parse(storedUser);

  if (email === user.email && password === user.password) {
    alert("Đăng nhập thành công!");
    localStorage.setItem("isLogin", "true");
    window.location.href = "/index/index.html";
  } else {
    alert("Email hoặc mật khẩu không đúng!");
  }
});
