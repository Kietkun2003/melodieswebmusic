const signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("username").value.trim();
  const email = document.getElementById("E-Mail").value.trim();
  const password = document.getElementById("password").value.trim();
  const phone = document.getElementById("phone").value.trim();

  if (!name || !email || !password || !phone) {
    alert("Vui lòng nhập đầy đủ thông tin");
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert("Email không hợp lệ");
    return;
  }

  if (password.length < 6) {
    alert("Mật khẩu phải từ 6 ký tự");
    return;
  }

  const user = {
    name,
    email,
    password,
    phone,
  };

  localStorage.setItem("user", JSON.stringify(user));

  alert("Đăng ký thành công! Vui lòng đăng nhập.");
  window.location.href; //= "./Login/login.html"; // ko ăn đg dẫn
});
