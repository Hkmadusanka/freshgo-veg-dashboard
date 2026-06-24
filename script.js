// Central Data Repositories for Orders & Inventory Streams
let veggieOrders = [
    { id: 101, customer: "Siriwardhana Stores", area: "Pugoda", items: "Carrot 20kg, Leeks 15kg", weight: 35, amount: 14500, status: "pending" },
    { id: 102, customer: "Jayasekara Retailers", area: "Kirindiwela", items: "Potato 50kg, Pumpkin 20kg", weight: 70, amount: 22000, status: "delivered" },
    { id: 103, customer: "Gampaha Super Center", area: "Gampaha", items: "Cabbage 12kg, Brinjal 10kg", weight: 22, amount: 8400, status: "delivered" },
    { id: 104, customer: "Ranasinghe Vegetable Stall", area: "Delgoda", items: "Beans 15kg, Tomato 10kg", weight: 25, amount: 11200, status: "pending" }
];

let inventoryStock = [
    { id: "v1", name: "Carrot", category: "Root Crops", stock: 120, rate: 450 },
    { id: "v2", name: "Leeks", category: "Leaves Tiers", stock: 85, rate: 380 },
    { id: "v3", name: "Potato", category: "Tubers Mix", stock: 350, rate: 260 },
    { id: "v4", name: "Pumpkin", category: "Gourds Style", stock: 15, rate: 180 }, // Low Stock example
    { id: "v5", name: "Tomato", category: "Fruit Crops", stock: 0, rate: 520 }    // Out of Stock example
];

let activeTab = 'overview';

// Initial Application Loader Execution Context
document.addEventListener("DOMContentLoaded", () => {
    recalculateDashboardMetrics();
});

// Single-Page Architecture Switching Engine Controller
function switchTab(targetTabId) {
    activeTab = targetTabId;
    
    // Manage visual styling metrics nodes references state across navigation links
    const tabs = ['overview', 'orders', 'inventory'];
    tabs.forEach(tab => {
        const btn = document.getElementById(`tab-${tab}`);
        const view = document.getElementById(`view-${tab}`);
        
        if (tab === targetTabId) {
            btn.className = "w-full flex items-center gap-3 px-4 py-3 bg-emerald-600/10 text-emerald-400 rounded-lg font-medium transition border border-emerald-500/10 text-left cursor-pointer";
            if(view) view.classList.remove('hidden');
        } else {
            btn.className = "w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-slate-800 hover:text-slate-200 rounded-lg font-medium transition text-left cursor-pointer";
            if(view) view.classList.add('hidden');
        }
    });

    // Control Dynamic Header Labels contextual text lines updates matrix
    const titleEl = document.getElementById("page-title");
    const descEl = document.getElementById("page-desc");
    const actionBtn = document.getElementById("action-btn");

    if (targetTabId === 'overview') {
        titleEl.textContent = "Sales Overview";
        descEl.textContent = "Manage your daily vegetable orders, sales distribution and revenue.";
        actionBtn.innerHTML = `<i class="fa-solid fa-circle-plus"></i> New Order`;
        actionBtn.className = "bg-emerald-500 hover:bg-emerald-600 text-slate-950 px-4 py-2.5 rounded-xl text-sm font-bold transition flex items-center gap-2 shadow-lg shadow-emerald-500/20 cursor-pointer";
    } else if (targetTabId === 'orders') {
        titleEl.textContent = "Orders Log Sheet";
        descEl.textContent = "Review, fulfill, filter and manage live active commercial customer dispatches.";
        actionBtn.innerHTML = `<i class="fa-solid fa-circle-plus"></i> New Order`;
        actionBtn.className = "bg-emerald-500 hover:bg-emerald-600 text-slate-950 px-4 py-2.5 rounded-xl text-sm font-bold transition flex items-center gap-2 shadow-lg shadow-emerald-500/20 cursor-pointer";
    } else if (targetTabId === 'inventory') {
        titleEl.textContent = "Stock Inventory";
        descEl.textContent = "Monitor available wholesale stocks weights parameters metrics, alerts and pricing controls.";
        actionBtn.innerHTML = `<i class="fa-solid fa-boxes-layer-box"></i> Quick Restock`;
        actionBtn.className = "bg-cyan-500 hover:bg-cyan-600 text-slate-950 px-4 py-2.5 rounded-xl text-sm font-bold transition flex items-center gap-2 shadow-lg shadow-cyan-500/20 cursor-pointer";
    }

    recalculateDashboardMetrics();
}

// Global Re-calculation Loop Handler Engine
function recalculateDashboardMetrics() {
    const totalRevenue = veggieOrders.filter(o => o.status === 'delivered').reduce((acc, c) => acc + c.amount, 0);
    const countPending = veggieOrders.filter(o => o.status === 'pending').length;
    const countDelivered = veggieOrders.filter(o => o.status === 'delivered').length;
    const totalWeight = veggieOrders.reduce((acc, c) => acc + c.weight, 0);

    document.getElementById("stat-sales").textContent = totalRevenue.toLocaleString();
    document.getElementById("stat-pending").textContent = countPending;
    document.getElementById("stat-delivered").textContent = countDelivered;
    document.getElementById("stat-weight").textContent = totalWeight.toLocaleString();

    // Manage Objective Milestone Targets Calculation metrics parameters (Capacity: 150kg default)
    const capacityLimitBase = 150;
    const progressPercent = Math.min((totalWeight / capacityLimitBase) * 100, 100).toFixed(1);
    
    const progressTextNode = document.getElementById("progress-text");
    const progressBarNode = document.getElementById("progress-bar");
    if(progressTextNode) progressTextNode.textContent = `${progressPercent}%`;
    if(progressBarNode) progressBarNode.style.width = `${progressPercent}%`;

    // Direct structural updates to currently targeted active interface logs layout
    if (activeTab === 'overview') {
        renderOverviewGraph();
    } else if (activeTab === 'orders') {
        filterOrdersTable();
    } else if (activeTab === 'inventory') {
        renderInventoryTable();
    }
}

// Render Engine: Overview Graph Node Interface Component
function renderOverviewGraph() {
    const container = document.getElementById("graph-container");
    const labelsRow = document.getElementById("graph-labels");
    if(!container || !labelsRow) return;

    container.innerHTML = "";
    labelsRow.innerHTML = "";

    const maxAmountValueBound = veggieOrders.length > 0 ? Math.max(...veggieOrders.map(o => o.amount)) : 10000;

    veggieOrders.forEach(order => {
        const heightPercentage = ((order.amount / maxAmountValueBound) * 85) + 5;
        const isDelivered = order.status === 'delivered';

        const col = document.createElement("div");
        col.className = "flex-1 flex flex-col items-center group relative h-full justify-end";
        col.innerHTML = `
            <div class="absolute bottom-full mb-1 hidden group-hover:flex flex-col items-center bg-slate-900 border border-emerald-500/30 p-2 rounded-lg text-[10px] z-20 shadow-xl pointer-events-none min-w-[110px]">
                <p class="font-bold text-white">${order.customer}</p>
                <p class="text-emerald-400">Rs. ${order.amount.toLocaleString()}</p>
                <p class="text-slate-400">${order.weight} Kg dispatched</p>
            </div>
            <div class="w-full sm:w-10 rounded-t-md transition-all duration-500 ${isDelivered ? 'bg-gradient-to-t from-emerald-600 to-emerald-400' : 'bg-slate-700 border border-dashed border-slate-500/40'}" style="height: ${heightPercentage}%"></div>
        `;
        container.appendChild(col);

        const lbl = document.createElement("span");
        lbl.className = "flex-1 text-center truncate max-w-[70px] font-medium";
        lbl.textContent = order.customer.split(' ')[0];
        labelsRow.appendChild(lbl);
    });
}

// Render Engine: Orders Log Table Rendering Filter Configuration Matrix
function filterOrdersTable() {
    const filterSelect = document.getElementById("statusFilter");
    const tbody = document.getElementById("order-tbody");
    if(!tbody) return;
    
    tbody.innerHTML = "";
    const filterValue = filterSelect ? filterSelect.value : "all";

    let dataset = veggieOrders;
    if (filterValue !== "all") {
        dataset = veggieOrders.filter(o => o.status === filterValue);
    }

    if (dataset.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="p-8 text-center text-slate-500 font-medium">No order files documented match guidelines query criteria bounds.</td></tr>`;
        return;
    }

    dataset.forEach(order => {
        const isDelivered = order.status === 'delivered';
        const tr = document.createElement("tr");
        tr.className = "hover:bg-slate-800/20 transition-colors duration-150 animate-row";
        tr.innerHTML = `
            <td class="p-4">
                <div class="font-bold text-white">${order.customer}</div>
                <div class="text-xs text-slate-400 flex items-center gap-1 mt-0.5"><i class="fa-solid fa-location-dot text-emerald-500 text-[10px]"></i> ${order.area}</div>
            </td>
            <td class="p-4">
                <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${isDelivered ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'}" >
                    <i class="fa-solid ${isDelivered ? 'fa-circle-check' : 'fa-clock-rotate-left'} text-[10px]"></i> ${isDelivered ? 'Delivered' : 'Pending'}
                </span>
            </td>
            <td class="p-4 text-slate-300 font-medium">${order.items}</td>
            <td class="p-4 text-center font-extrabold text-white">${order.weight} <span class="text-xs font-normal text-slate-500">Kg</span></td>
            <td class="p-4 text-right"><span class="inline-flex items-center gap-0.5 font-black text-white"><span class="text-xs font-semibold text-emerald-500">Rs.</span>${order.amount.toLocaleString()}</span></td>
            <td class="p-4 text-center">
                ${!isDelivered ? `<button onclick="markOrderDelivered(${order.id})" class="text-slate-950 bg-emerald-400 hover:bg-emerald-300 text-xs font-extrabold px-3 py-1 rounded-xl shadow-md transition duration-150 cursor-pointer">Fulfill Order</button>` : `<span class="text-xs text-emerald-500/50 font-bold"><i class="fa-solid fa-check-double"></i> Handed Over</span>`}
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Render Engine: Stock Inventory Panel Elements Compilation Mapping Routine
function renderInventoryTable() {
    const tbody = document.getElementById("inventory-tbody");
    if(!tbody) return;
    tbody.innerHTML = "";

    inventoryStock.forEach(item => {
        let alertBadge = "";
        if (item.stock === 0) {
            alertBadge = `<span class="px-2 py-0.5 rounded text-[10px] font-black bg-rose-500/10 text-rose-400 border border-rose-500/20 uppercase">Out of stock</span>`;
        } else if (item.stock < 30) {
            alertBadge = `<span class="px-2 py-0.5 rounded text-[10px] font-black bg-amber-500/10 text-amber-400 border border-amber-500/20 uppercase">Critical Low</span>`;
        } else {
            alertBadge = `<span class="px-2 py-0.5 rounded text-[10px] font-black bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase">Healthy</span>`;
        }

        const tr = document.createElement("tr");
        tr.className = "hover:bg-slate-800/20 transition-colors duration-150 animate-row";
        tr.innerHTML = `
            <td class="p-4 font-bold text-white flex items-center gap-2"><i class="fa-solid fa-cubes-stacked text-emerald-500/60 text-xs"></i> ${item.name}</td>
            <td class="p-4 text-slate-400 font-medium text-xs">${item.category}</td>
            <td class="p-4 text-center font-extrabold text-slate-200">${item.stock} <span class="text-xs font-normal text-slate-500">Kg available</span></td>
            <td class="p-4 text-right font-bold text-white"><span class="text-xs text-emerald-500 font-medium mr-0.5">Rs.</span>${item.rate}</td>
            <td class="p-4 text-center">${alertBadge}</td>
            <td class="p-4 text-center">
                <button onclick="openRestockForm('${item.id}')" class="text-xs font-bold text-cyan-400 hover:text-cyan-300 px-2.5 py-1 rounded bg-cyan-500/10 border border-cyan-500/10 hover:bg-cyan-500/20 transition cursor-pointer"><i class="fa-solid fa-square-plus"></i> Add Stock</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Fulfillment Operational Handler Actions Core Pipeline Routine Call
function markOrderDelivered(id) {
    const idx = veggieOrders.findIndex(o => o.id === id);
    if (idx !== -1) {
        veggieOrders[idx].status = "delivered";
        showNotificationToast("Order successfully status tagged to dispatched delivered stream!");
        recalculateDashboardMetrics();
    }
}

// Router Action Wrapper Interface Component mapping Rule Configurations
function openContextModal() {
    if (activeTab === 'inventory') {
        renderRestockModalLayout();
    } else {
        renderNewOrderModalLayout();
    }
    document.getElementById("contextModal").classList.remove("hidden");
}

function closeContextModal() {
    document.getElementById("contextModal").classList.add("hidden");
}

// Form Component Assembler: New Order Creation Panel Element Nodes
function renderNewOrderModalLayout() {
    const wrapper = document.getElementById("modal-content-wrapper");
    wrapper.innerHTML = `
        <h3 class="text-lg font-bold text-white mb-4">Log Commercial Customer Order</h3>
        <form onsubmit="processOrderFormSubmit(event)" class="space-y-4">
            <div>
                <label class="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Customer Name / Hub</label>
                <input type="text" id="fcustName" required placeholder="e.g., Jayasinghe Retail Hub" class="w-full bg-[#0b0f19] border border-slate-800 rounded-xl p-2.5 text-white outline-none focus:border-emerald-500 transition text-sm">
            </div>
            <div>
                <label class="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Delivery Destination Sector</label>
                <input type="text" id="farea" required placeholder="e.g., Pugoda / Hanwella" class="w-full bg-[#0b0f19] border border-slate-800 rounded-xl p-2.5 text-white outline-none focus:border-emerald-500 transition text-sm">
            </div>
            <div>
                <label class="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Vegetable Commodities Mix Line Summary</label>
                <input type="text" id="fitems" required placeholder="e.g., Leeks 20kg, Carrot 30kg" class="w-full bg-[#0b0f19] border border-slate-800 rounded-xl p-2.5 text-white outline-none focus:border-emerald-500 transition text-sm">
            </div>
            <div class="grid grid-cols-2 gap-4">
                <div>
                    <label class="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Total Weight (Kg)</label>
                    <input type="number" id="fweight" required placeholder="50" min="1" class="w-full bg-[#0b0f19] border border-slate-800 rounded-xl p-2.5 text-white outline-none focus:border-emerald-500 transition text-sm">
                </div>
                <div>
                    <label class="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Invoice Bill (Rs.)</label>
                    <input type="number" id="famount" required placeholder="18500" min="10" class="w-full bg-[#0b0f19] border border-slate-800 rounded-xl p-2.5 text-white outline-none focus:border-emerald-500 transition text-sm">
                </div>
            </div>
            <div class="flex justify-end gap-3 mt-6">
                <button type="button" onclick="closeContextModal()" class="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-xl text-sm font-medium cursor-pointer">Dismiss</button>
                <button type="submit" class="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 rounded-xl text-sm font-bold shadow-lg shadow-emerald-500/20 cursor-pointer">Register Order</button>
            </div>
        </form>
    `;
}

// Form Component Assembler: Restock Panel Element Nodes
function openRestockForm(itemId) {
    const targetObj = inventoryStock.find(i => i.id === itemId);
    if(!targetObj) return;

    const wrapper = document.getElementById("modal-content-wrapper");
    wrapper.innerHTML = `
        <h3 class="text-lg font-bold text-white mb-2">Restock System Inventory</h3>
        <p class="text-xs text-slate-400 mb-4">Target Commodity Segment: <span class="text-cyan-400 font-bold">${targetObj.name}</span></p>
        <form onsubmit="processRestockFormSubmit(event, '${targetObj.id}')" class="space-y-4">
            <div>
                <label class="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Additional Weight Volume to Inject (Kg)</label>
                <input type="number" id="faddStock" required placeholder="50" min="1" class="w-full bg-[#0b0f19] border border-slate-800 rounded-xl p-2.5 text-white outline-none focus:border-cyan-500 transition text-sm">
            </div>
            <div>
                <label class="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Adjust Wholesale Base Pricing Tier (Rs. per Kg)</label>
                <input type="number" id="faddRate" value="${targetObj.rate}" required min="1" class="w-full bg-[#0b0f19] border border-slate-800 rounded-xl p-2.5 text-white outline-none focus:border-cyan-500 transition text-sm">
            </div>
            <div class="flex justify-end gap-3 mt-6">
                <button type="button" onclick="closeContextModal()" class="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-xl text-sm font-medium cursor-pointer">Dismiss</button>
                <button type="submit" class="px-4 py-2 bg-cyan-500 hover:bg-cyan-600 text-slate-950 rounded-xl text-sm font-bold shadow-lg shadow-cyan-500/20 cursor-pointer">Inject Stock</button>
            </div>
        </form>
    `;
    document.getElementById("contextModal").classList.remove("hidden");
}

// Form Component Assembler: Global Quick Restock Helper Matrix Loop Definition Switch
function renderRestockModalLayout() {
    const wrapper = document.getElementById("modal-content-wrapper");
    wrapper.innerHTML = `
        <h3 class="text-lg font-bold text-white mb-4">Batch Commodity Selector Restock</h3>
        <div class="space-y-3 max-h-60 overflow-y-auto pr-1">
            ${inventoryStock.map(item => `
                <div class="flex items-center justify-between p-2.5 bg-[#0b0f19] rounded-xl border border-slate-800/80">
                    <span class="font-bold text-sm text-white">${item.name}</span>
                    <button onclick="openRestockForm('${item.id}')" class="text-xs bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/20 font-bold px-2.5 py-1 rounded-lg transition cursor-pointer">Select</button>
                </div>
            `).join('')}
        </div>
        <div class="flex justify-end mt-4">
            <button onclick="closeContextModal()" class="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-xl text-sm font-medium cursor-pointer">Close</button>
        </div>
    `;
}

// Processing Execution: Form Pipelines Interceptors Submissions
function processOrderFormSubmit(e) {
    e.preventDefault();
    const payload = {
        id: Date.now(),
        customer: document.getElementById("fcustName").value,
        area: document.getElementById("farea").value,
        items: document.getElementById("fitems").value,
        weight: parseInt(document.getElementById("fweight").value),
        amount: parseInt(document.getElementById("famount").value),
        status: "pending"
    };
    veggieOrders.unshift(payload);
    closeContextModal();
    showNotificationToast("New customer vegetable order captured successfully!");
    recalculateDashboardMetrics();
}

function processRestockFormSubmit(e, itemId) {
    e.preventDefault();
    const idx = inventoryStock.findIndex(i => i.id === itemId);
    if (idx !== -1) {
        const addedVol = parseInt(document.getElementById("faddStock").value);
        const newRate = parseInt(document.getElementById("faddRate").value);
        
        inventoryStock[idx].stock += addedVol;
        inventoryStock[idx].rate = newRate;
        
        closeContextModal();
        showNotificationToast(`Stock inventory balances for ${inventoryStock[idx].name} topped up successfully!`);
        recalculateDashboardMetrics();
    }
}

// System Trigger Simulations Update Modules
function refreshData() {
    const icon = document.getElementById("refresh-icon");
    if(icon) icon.classList.add("fa-spin");

    setTimeout(() => {
        if(icon) icon.classList.remove("fa-spin");
        showNotificationToast("System tracking state streams synchronized with data pools!");
        recalculateDashboardMetrics();
    }, 500);
}

// Micro Toast Banner Rendering Layer Element Updates Controller
function showNotificationToast(msgStrValueText) {
    const container = document.getElementById("toast");
    const label = document.getElementById("toast-msg");
    if(!container || !label) return;

    label.textContent = msgStrValueText;
    container.classList.remove("translate-y-20", "opacity-0");
    
    setTimeout(() => {
        container.classList.add("translate-y-20", "opacity-0");
    }, 2500);
}