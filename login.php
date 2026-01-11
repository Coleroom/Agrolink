<?php
session_start();
require_once 'db.php';

$msg = "";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $email = mysqli_real_escape_string($conn, $_POST["email"]);
    $pass  = $_POST["password"];

    $res = mysqli_query($conn, "SELECT * FROM users WHERE email='$email'");
    $user = mysqli_fetch_assoc($res);

    if ($user && password_verify($pass, $user["password"])) {
        $_SESSION["user_id"] = $user["id"];
        $_SESSION["user_name"] = $user["name"];
        $_SESSION["admin_name"] = $user["name"];
        $_SESSION["role"]    = $user["role"];

        if ($user["role"] === "admin") {
            header("Location: admin_dashboard.php");
        } else {
            header("Location: index.php");
        }
        exit;
    } else {
        $msg = "Invalid login details";
    }
}
?>

<!DOCTYPE html>
<html>
<head>
<title>Login</title>
<script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-100 ">
<nav class="bg-white border-b px-6 py-4 flex justify-between">
  <h1 class="text-xl font-bold text-emerald-700">🌱 AgroLink</h1>
</nav>


<form method="POST" class="bg-white p-6 rounded shadow w-96">
    <h2 class="text-xl font-bold mb-4">Login</h2>

    <?php if($msg): ?>
        <p class="text-red-600 mb-2"><?= $msg ?></p>
    <?php endif; ?>

    <input name="email" type="email" placeholder="Email" required class="input" />
    <input name="password" type="password" placeholder="Password" required class="input" />

    <button class="btn">Login</button>

    <p class="mt-3 text-sm">
        No account?
        <a href="register.php" class="text-emerald-600">Register</a>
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
