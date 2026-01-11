<?php
session_start();
if (!isset($_SESSION['user_id'])) {
    header("Location: login.php");
    exit;
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AgroLink | Revolutionizing Agriculture</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/lucide@latest"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Inter', sans-serif; scroll-behavior: smooth; }
        .glass-card {
            background: rgba(255, 255, 255, 0.9);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.2);
        }
        .fade-in { animation: fadeIn 0.4s ease-out; }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
    </style>
</head>
<body class="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50 to-teal-50">

    <nav class="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-emerald-100">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
            <div class="flex justify-between items-center h-16">
               
                <div class="flex items-center space-x-2 cursor-pointer" onclick="router.navigate('landing')">

                </div>
                <div id="nav-auth-section" class="flex items-center space-x-4"></div>
            </div>
           
        </div>
        
    </nav>



<nav class="bg-white border-b sticky top-0 z-50">
  <div class="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

    <div class="flex items-center space-x-2">
        <a href="dashboard.php" class="text-emerald-600 text-2xl font-bold"  >
      🌱 AgroLink</a>
    </div>
    <div class="flex items-center space-x-4">
      <span class="text-sm text-gray-500 hidden sm:block">
        👋  Logged in as: <strong> <?php echo $_SESSION['user_name']; ?></strong>
      </span>
      <a href="logout.php"
         class="text-sm font-semibold text-red-500 hover:text-red-600 border-radius: 20px">
        Logout
      </a>
    </div>

  </div>
</nav>



 
    <main id="app-viewport" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-[60vh]">
    </main>

    <section class="border-t border-slate-200 bg-white/50 py-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid md:grid-cols-3 gap-12 text-center md:text-left">
                <div class="space-y-4">
                    <h4 class="text-emerald-600 font-bold uppercase tracking-widest text-xs">The Vision</h4>
                    <h3 class="text-2xl font-bold text-slate-900">Empowering the Ecosystem</h3>
                    <p class="text-slate-600 leading-relaxed text-sm">
                        AgroLink isn't just a website; it's a financial and logistical bridge. We solve the three biggest hurdles in modern agriculture: <b>Capital</b>, <b>Land Access</b>, and <b>Operational Talent</b>.
                    </p>
                </div>

                <div class="space-y-4">
                    <h4 class="text-emerald-600 font-bold uppercase tracking-widest text-xs">The Mechanism</h4>
                    <h3 class="text-2xl font-bold text-slate-900">Global Connectivity</h3>
                    <p class="text-slate-600 leading-relaxed text-sm">
                        By digitizing land titles and farmer track records, we allow investors to deploy capital with confidence into verified projects, while landowners unlock value from idle assets.
                    </p>
                </div>

                <div class="space-y-4">
                    <h4 class="text-emerald-600 font-bold uppercase tracking-widest text-xs">The Guarantee</h4>
                    <h3 class="text-2xl font-bold text-slate-900">Secure Transparency</h3>
                    <p class="text-slate-600 leading-relaxed text-sm">
                        Every transaction and agreement on AgroLink is backed by smart contracts and legal frameworks to ensure that everyone—from the smallholder to the institutional fund—is protected.
                    </p>
                </div>
            </div>
        </div>
    </section>

    <footer class="bg-slate-900 text-slate-300 py-12">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex flex-col md:flex-row justify-between items-center border-b border-slate-800 pb-8 mb-8 gap-6">
                <div class="flex items-center space-x-2">
                    <i data-lucide="sprout" class="w-6 h-6 text-emerald-500"></i>
                    <span class="text-xl font-bold text-white tracking-tight">AgroLink Global</span>
                </div>
                <div class="flex space-x-6 text-sm">
                    <a href="#" class="hover:text-emerald-400 transition-colors">Privacy</a>
                    <a href="#" class="hover:text-emerald-400 transition-colors">Compliance</a>
                    <a href="#" class="hover:text-emerald-400 transition-colors">Documentation</a>
                    <a href="#" class="hover:text-emerald-400 transition-colors">Support</a>
                </div>
            </div>
            <div class="flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 gap-4">
                 © <?php echo date('Y'); ?> AgroLink Systems International. All rights reserved.
                <div class="flex items-center space-x-4">
                    <span class="flex items-center"><i data-lucide="shield-check" class="w-3 h-3 mr-1"></i> SSL Encrypted</span>
                    <span class="flex items-center"><i data-lucide="globe" class="w-3 h-3 mr-1"></i> Regional Nodes: NG, UK, US</span>
                </div>
            </div>
        </div>
<div class="mt-20">
    <h3 class="text-center text-xl font-bold text-slate-900 mb-12">The AgroLink Lifecycle</h3>
    <div class="grid md:grid-cols-4 gap-4 relative">
        <div class="p-6 text-center">
            <div class="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span class="text-emerald-700 font-bold">1</span>
            </div>
            <h5 class="font-bold text-slate-800">Verification</h5>
            <p class="text-xs text-slate-500 mt-2">Roles are vetted through global compliance standards.</p>
        </div>
        <div class="p-6 text-center">
            <div class="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span class="text-emerald-700 font-bold">2</span>
            </div>
            <h5 class="font-bold text-slate-800">Matching</h5>
            <p class="text-xs text-slate-500 mt-2">AI-driven matching of land, capital, and expertise.</p>
        </div>
        <div class="p-6 text-center">
            <div class="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span class="text-emerald-700 font-bold">3</span>
            </div>
            <h5 class="font-bold text-slate-800">Execution</h5>
            <p class="text-xs text-slate-500 mt-2">Contracts are signed and farming operations begin.</p>
        </div>
        <div class="p-6 text-center">
            <div class="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span class="text-emerald-700 font-bold">4</span>
            </div>
            <h5 class="font-bold text-slate-800">Harvest</h5>
            <p class="text-xs text-slate-500 mt-2">Profits are shared transparently via the platform.</p>
        </div>
    </div>
</div>

    </footer>

    <script src="app.js"></script>
</body>
</html>









