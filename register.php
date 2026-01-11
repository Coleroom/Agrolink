<?php
require_once "db.php";

$msg = "";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $name  = mysqli_real_escape_string($conn, $_POST["name"]);
    $email = mysqli_real_escape_string($conn, $_POST["email"]);
    $pass  = password_hash($_POST["password"], PASSWORD_DEFAULT);

    $check = mysqli_query($conn, "SELECT id FROM users WHERE email='$email'");
    if (mysqli_num_rows($check) > 0) {
        $msg = "Email already exists";
    } else {
        mysqli_query($conn,
            "INSERT INTO users (name, email, password, role)
             VALUES ('$name','$email','$pass','user')"
        );
        header("Location: login.php");
        exit;
    }
}
?>

<!DOCTYPE html>
<html>
<head>
<title>Register</title>
<script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-100">
    <nav class="bg-white border-b px-6 py-4 flex justify-between">
  <h1 class="text-xl font-bold text-emerald-700">🌱 AgroLink</h1>
</nav>

<form method="POST" class="bg-white p-6 rounded shadow w-96">
    <h2 class="text-xl font-bold mb-4">Create Account</h2>

    <?php if($msg): ?>
        <p class="text-red-600 mb-2"><?= $msg ?></p>
    <?php endif; ?>

    <input name="name" placeholder="Full Name" required class="input" />
    <input name="email" type="email" placeholder="Email" required class="input" />
    <input name="password" type="password" placeholder="Password" required class="input" />

    <button class="btn">Register</button>

    <p class="mt-3 text-sm">
        Already have account?
        <a href="login.php" class="text-emerald-600">Login</a>
    </p>
</form>

<style>
.input{width:100%;padding:10px;border:1px solid #ccc;border-radius:6px;margin-bottom:10px}
.btn{width:100%;background:#059669;color:white;padding:10px;border-radius:6px}
form{
    margin-top: 80px;
    margin-left: 35%;
}
</style>

</body>
</html>
