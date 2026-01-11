// --- Global State & Configuration ---
const state = {
    currentUser: JSON.parse(localStorage.getItem('agrolink_user')) || null,
    currentPage: 'landing',
    searchQuery: '',
    activeCategory: 'All',
    listings: [
        { id: 1, title: 'Arable Land in Oyo', type: 'Land', size: '50ha', cost: '$12,000/yr', tag: 'High Yield', icon: 'map', location: 'Oyo State', description: 'Deep fertile soil suitable for maize and cassava.' },
        { id: 2, title: 'Seed Capital for Cocoa', type: 'Investment', range: '$5k - $20k', tag: 'Open', icon: 'trending-up', location: 'Ondo/Edo', description: 'Supporting smallholder cocoa farmers with improved seedlings.' },
        { id: 3, title: 'Wheat Expansion Project', type: 'Farmer', location: 'Northern Region', tag: 'Verified', icon: 'user-check', size: '100ha+', description: 'Experienced wheat farmer seeking mechanical partnership.' },
        { id: 4, title: 'Greenhouse Tech Fund', type: 'Investment', range: '$50k+', tag: 'Growth', icon: 'zap', location: 'Lagos/Remote', description: 'Venture fund for smart-climate greenhouse automation.' }
    ],
    roles: {
        farmer: { title: 'Farmer', icon: 'sprout', color: 'emerald', theme: 'from-emerald-600 to-green-600', fields: [{ name: 'location', label: 'Farm Location', type: 'text', placeholder: 'State, Region' }, { name: 'farmSize', label: 'Total Acreage', type: 'select', options: ['Small', 'Medium', 'Large'] }, { name: 'cropType', label: 'Primary Crop', type: 'text', placeholder: 'e.g., Grains' }, { name: 'experience', label: 'Years', type: 'number', placeholder: 'Years' }] },
        investor: { title: 'Investor', icon: 'dollar-sign', color: 'blue', theme: 'from-blue-600 to-indigo-600', fields: [{ name: 'orgName', label: 'Entity', type: 'text', placeholder: 'Name' }, { name: 'investRange', label: 'Capacity', type: 'select', options: ['$5k+', '$50k+', '$250k+'] }, { name: 'focusArea', label: 'Sector', type: 'select', options: ['Tech', 'Sustainable', 'Supply Chain'] }, { name: 'taxId', label: 'Tax ID', type: 'text', placeholder: 'Verification #' }] },
        landowner: { title: 'Landowner', icon: 'map-pin', color: 'purple', theme: 'from-purple-600 to-pink-600', fields: [{ name: 'landAddress', label: 'Address', type: 'text', placeholder: 'Location' }, { name: 'soilType', label: 'Quality', type: 'select', options: ['Arable', 'Pasture'] }, { name: 'leaseTerms', label: 'Terms', type: 'select', options: ['Short', 'Long'] }, { name: 'availability', label: 'Date', type: 'date', placeholder: '' }] }
    }
};

// --- Utilities & Logic ---
const router = {
    navigate: (page) => { state.currentPage = page; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); },
    login: (userData) => { state.currentUser = userData; localStorage.setItem('agrolink_user', JSON.stringify(userData)); router.navigate('profile'); },
    logout: () => { state.currentUser = null; localStorage.removeItem('agrolink_user'); router.navigate('landing'); }
};

const handleSearch = (val) => { state.searchQuery = val; render(); };
const filterCategory = (cat) => { state.activeCategory = cat; render(); };

// --- Inquiry System Actions ---
function openInquiry(id) {
    if (!state.currentUser) {
        alert("Verification Required: Please sign in to message partners.");
        return router.navigate('landing');
    }
    const area = document.getElementById(`action-area-${id}`);
    area.innerHTML = `
        <div class="fade-in pt-4 border-t space-y-3">
            <textarea id="msg-${id}" class="w-full p-3 text-sm rounded-xl border bg-slate-50 outline-none focus:ring-2 focus:ring-emerald-500" rows="3" placeholder="Explain your interest or requirements..."></textarea>
            <div class="flex gap-2">
                <button onclick="sendInquiry(${id})" class="flex-1 py-2 bg-emerald-600 text-white text-xs font-bold rounded-lg shadow-md shadow-emerald-100">Send Secure Inquiry</button>
                <button onclick="render()" class="px-3 py-2 bg-slate-100 text-slate-500 text-xs font-bold rounded-lg">Cancel</button>
            </div>
        </div>
    `;
    lucide.createIcons();
}

function sendInquiry(id) {
    const btn = event.target;
    btn.innerHTML = `<i data-lucide="loader" class="animate-spin w-4 h-4"></i>`;
    lucide.createIcons();
    
    setTimeout(() => {
        const area = document.getElementById(`action-area-${id}`);
        area.innerHTML = `
            <div class="flex items-center space-x-2 text-emerald-600 font-bold text-xs p-4 bg-emerald-50 rounded-xl border border-emerald-100 fade-in">
                <i data-lucide="check-circle" class="w-4 h-4"></i>
                <span>Proposal sent to representative.</span>
            </div>
        `;
        lucide.createIcons();
    }, 1200);
}

const createInputField = (f) => {
    const cls = "w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all bg-slate-50 focus:bg-white text-slate-700";
    let input = f.type === 'select' ? `<select required name="${f.name}" class="${cls}"><option value="" disabled selected>Select</option>${f.options.map(o => `<option value="${o}">${o}</option>`).join('')}</select>` : `<input required type="${f.type}" name="${f.name}" class="${cls}" placeholder="${f.placeholder}">`;
    return `<div class="space-y-1.5"><label class="text-xs font-bold text-slate-500 uppercase tracking-tighter">${f.label}</label>${input}</div>`;
};

// --- View Components ---
const Components = {
    Landing: () => `
        <div class="fade-in text-center mb-16 py-10">
            <span class="px-4 py-1 bg-emerald-100 text-emerald-700 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 inline-block shadow-sm">Global Agri-Gateway</span>
            <h1 class="text-5xl md:text-7xl font-extrabold text-slate-900 mb-6 tracking-tight">The <span class="text-emerald-600">Global Standard</span> for Agri-Trade.</h1>
            <p class="text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">Connecting verified farmers, modern landowners, and professional investors in one secure ecosystem.</p>
        </div>
        <div class="grid md:grid-cols-3 gap-8">
            ${Object.entries(state.roles).map(([key, role]) => `
                <div onclick="router.navigate('register-${key}')" class="bg-white rounded-3xl p-8 shadow-sm hover:shadow-2xl transition-all border border-slate-100 cursor-pointer group transform hover:-translate-y-2">
                    <div class="w-16 h-16 bg-${role.color}-50 rounded-2xl flex items-center justify-center mb-6"><i data-lucide="${role.icon}" class="text-${role.color}-600"></i></div>
                    <h3 class="text-2xl font-bold mb-4">${role.title} Portal</h3>
                    <p class="text-slate-500 text-sm mb-6">Gain access to specialized ${role.title.toLowerCase()} resources and networks.</p>
                    <button class="w-full py-4 bg-slate-900 text-white rounded-xl group-hover:bg-emerald-600 transition-colors">Enter Portal</button>
                </div>
            `).join('')}
        </div>
    `,

    RegistrationForm: (roleKey) => {
        const role = state.roles[roleKey];
        return `<div class="max-w-3xl mx-auto fade-in bg-white rounded-[2.5rem] shadow-2xl p-8 md:p-12 border border-slate-100">
            <h2 class="text-3xl font-bold mb-8">Secure Registration: ${role.title}</h2>
            <form id="reg-form" class="space-y-8" onsubmit="handleFormSubmit(event, '${role.title}')">
                <div class="grid md:grid-cols-2 gap-6">
                    ${createInputField({ name: 'name', label: 'Full Name', type: 'text', placeholder: 'Name' })}
                    ${createInputField({ name: 'email', label: 'Email', type: 'email', placeholder: 'Email' })}
                </div>
                <div class="p-8 bg-slate-50 rounded-3xl grid md:grid-cols-2 gap-6">${role.fields.map(f => createInputField(f)).join('')}</div>
                <button type="submit" class="w-full py-5 bg-gradient-to-r ${role.theme} text-white font-bold rounded-2xl shadow-xl">Initialize Global Identity</button>
            </form>
        </div>`;
    },

    Marketplace: () => {
        const filtered = state.listings.filter(i => (state.activeCategory === 'All' || i.type === state.activeCategory) && i.title.toLowerCase().includes(state.searchQuery.toLowerCase()));
        return `
        <div class="fade-in space-y-8">
            <div class="flex flex-col md:flex-row justify-between items-end gap-6">
                <div><h1 class="text-3xl font-bold text-slate-900">Marketplace</h1><p class="text-slate-500 font-medium tracking-tight">Verified agricultural assets & opportunities</p></div>
                <div class="flex bg-white p-1 rounded-2xl border shadow-sm">
                    ${['All', 'Land', 'Investment', 'Farmer'].map(c => `<button onclick="filterCategory('${c}')" class="px-6 py-2 rounded-xl text-xs font-bold transition-all ${state.activeCategory === c ? 'bg-slate-900 text-white' : 'text-slate-500 hover:bg-slate-50'}">${c}</button>`).join('')}
                </div>
            </div>
            
            <div class="relative"><i data-lucide="search" class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400"></i><input type="text" oninput="handleSearch(this.value)" value="${state.searchQuery}" placeholder="Search location, asset type..." class="w-full pl-12 pr-4 py-4 rounded-2xl bg-white border border-slate-200 shadow-sm outline-none focus:ring-2 focus:ring-emerald-500"></div>
            
            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                ${filtered.map(i => `
                <div class="bg-white rounded-3xl border p-6 hover:shadow-xl transition-all flex flex-col justify-between">
                    <div class="space-y-4">
                        <div class="flex justify-between items-start">
                            <div class="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center"><i data-lucide="${i.icon}" class="text-emerald-600"></i></div>
                            <span class="text-[10px] font-black uppercase text-emerald-700 bg-emerald-100 px-2 py-1 rounded-md">${i.tag}</span>
                        </div>
                        <h3 class="text-xl font-bold mb-1">${i.title}</h3>
                        <p class="text-xs text-slate-400 font-bold uppercase tracking-widest">${i.location}</p>
                        <p class="text-sm text-slate-600 leading-relaxed">${i.description}</p>
                        <div class="text-sm font-bold text-slate-900">${i.size || i.range}</div>
                    </div>
                    
                    <div id="action-area-${i.id}" class="mt-8">
                        <button onclick="openInquiry(${i.id})" class="w-full py-4 bg-slate-900 text-white font-bold rounded-xl hover:bg-emerald-600 transition-all flex items-center justify-center space-x-2">
                            <span>Contact Representative</span>
                            <i data-lucide="message-circle" class="w-4 h-4"></i>
                        </button>
                    </div>
                </div>`).join('')}
            </div>
        </div>`;
    },

    Profile: () => {
        const user = state.currentUser;
        const role = state.roles[user.role.toLowerCase()] || state.roles.farmer;
        const metrics = {'Farmer':[{l:'Soil',v:'A+'},{l:'Grants',v:'2'}],'Investor':[{l:'ROI',v:'12.4%'},{l:'Stakes',v:'14'}],'Landowner':[{l:'Occupancy',v:'100%'},{l:'Revenue',v:'₦4.2M'}]}[user.role] || [];
        
        return `<div class="max-w-6xl mx-auto fade-in space-y-8">
            <div class="bg-white p-6 rounded-3xl border flex flex-col md:flex-row justify-between items-center gap-4">
                <div class="flex items-center space-x-4"><div class="w-12 h-12 rounded-xl bg-gradient-to-br ${role.theme} flex items-center justify-center text-white shadow-lg"><i data-lucide="${role.icon}"></i></div><div><h1 class="font-bold text-lg">${user.name}</h1><p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">${user.role} Status</p></div></div>
                <button onclick="router.navigate('marketplace')" class="w-full md:w-auto px-8 py-3 bg-emerald-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-emerald-200 hover:bg-emerald-500 transition-all">Explore Marketplace</button>
            </div>
            <div class="grid md:grid-cols-2 gap-6">
                ${metrics.map(m => `<div class="bg-white p-8 rounded-3xl border shadow-sm"><p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">${m.l}</p><p class="text-3xl font-black mt-2 text-slate-900">${m.v}</p></div>`).join('')}
            </div>
            <div class="bg-white rounded-3xl border p-8 shadow-sm"><h3 class="font-bold mb-6 text-slate-900">Verification Records</h3><div class="grid md:grid-cols-2 gap-4">${Object.entries(user).map(([k,v]) => ['password','role'].includes(k) ? '' : `<div class="p-4 bg-slate-50 rounded-2xl border border-slate-100"><p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">${k}</p><p class="font-bold text-slate-700 mt-1">${v}</p></div>`).join('')}</div></div>
        </div>`;
    }
};

// --- Execution & Rendering ---
function handleFormSubmit(e, role) {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    btn.disabled = true;
    btn.innerHTML = `<i data-lucide="refresh-cw" class="animate-spin w-5 h-5"></i>`; lucide.createIcons();
    setTimeout(() => {
        const data = Object.fromEntries(new FormData(e.target).entries());
        router.login({ ...data, role });
    }, 1000);
}

function render() {
    const app = document.getElementById('app-viewport');
    const navAuth = document.getElementById('nav-auth-section');

    navAuth.innerHTML = state.currentUser 
        ? `<div class="flex items-center space-x-6">
            <button onclick="router.navigate('marketplace')" class="text-sm font-bold ${state.currentPage === 'marketplace' ? 'text-emerald-600 underline underline-offset-8' : 'text-slate-600'}">Marketplace</button>
            <button onclick="router.navigate('profile')" class="text-sm font-bold ${state.currentPage === 'profile' ? 'text-emerald-600 underline underline-offset-8' : 'text-slate-600'}">Dashboard</button>
            <button onclick="router.logout()" class="px-4 py-2 text-xs font-bold text-rose-600 bg-rose-50 rounded-lg hover:bg-rose-100">Sign Out</button>
           </div>`
        : `<button onclick="router.navigate('landing')" class="px-6 py-2.5 text-xs font-bold text-slate-900 border-2 rounded-xl hover:bg-slate-50 transition-all">Member Sign In</button>`;

    app.style.opacity = '0';
    setTimeout(() => {
        if (state.currentPage === 'landing') app.innerHTML = Components.Landing();
        else if (state.currentPage === 'marketplace') app.innerHTML = Components.Marketplace();
        else if (state.currentPage === 'profile') app.innerHTML = state.currentUser ? Components.Profile() : Components.Landing();
        else if (state.currentPage.startsWith('register-')) app.innerHTML = Components.RegistrationForm(state.currentPage.split('-')[1]);
        app.style.opacity = '1';
        lucide.createIcons();
    }, 200);
}

document.addEventListener('DOMContentLoaded', render);