<?php
session_start();
require_once  'db.php';

if (($_SESSION["role"]  !=="admin")) {
    header("Location: login.php");
    exit;
}

$users = mysqli_query($conn, "SELECT * FROM users ORDER BY created_at DESC");
?>

<!DOCTYPE html>
<html>
<head>
  <title>Admin Dashboard | AgroLink</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>

<body class="bg-gray-100">

<!-- NAV -->
<nav class="bg-white border-b px-6 py-4 flex justify-between">
  <h1 class="text-xl font-bold text-emerald-600">🌱 AgroLink Admin</h1>
  <div>
    <span class="mr-4 text-gray-600"><?= $_SESSION["admin_name"] ?></span>
    <a href="logout.php" class="text-red-500 font-semibold">Logout</a>
  </div>
</nav>

<!-- CONTENT -->
<div class="max-w-7xl mx-auto px-6 py-10">

  <h2 class="text-3xl font-bold mb-6">Registered Users</h2>

  <div class="bg-white rounded shadow overflow-x-auto">
    <table class="w-full text-left">
      <thead class="bg-gray-50">
        <tr>
          <th class="p-4">S/N</th>
          <th class="p-4">Name</th>
          <th class="p-4">Email</th>
          <th class="p-4">Role</th>
          <th class="p-4">Date</th>
        </tr>
      </thead>
      <tbody>
        <?php
        $sn = 1;
         while ($u = mysqli_fetch_assoc($users)): ?>
          
        <tr class="border-t">
            <td class="p-4"><?php  echo $sn++; ?></td>
          <td class="p-4"><?= htmlspecialchars($u["name"]) ?></td>
          <td class="p-4"><?= htmlspecialchars($u["email"]) ?></td>
          <td class="p-4">
            <span class="px-3 py-1 rounded text-sm
              <?= $u["role"] === "admin" ? "bg-red-100 text-red-600" : "bg-emerald-100 text-emerald-600" ?>">
              <?= $u["role"] ?>
            </span>
          </td>
          <td class="p-4"><?= $u["created_at"] ?></td>
        </tr>
        <?php endwhile; ?>
      </tbody>
    </table>
  </div>

</div>

</body>
</html>
