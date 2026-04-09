// Initial State
let currentState = {
    isAuthenticated: false,
    role: null, // 'admin' or 'member'
    currentView: 'dashboard'
};

// Data Simulator
const mockData = {
    members: [
        { id: 1, name: 'Ana Gómez', plan: 'Premium 40g', status: 'Activo', joinDate: '15/01/2023' },
        { id: 2, name: 'Lucas Silva', plan: 'Básico 20g', status: 'Pendiente', joinDate: '20/05/2023' },
        { id: 3, name: 'María Paz', plan: 'Standard 30g', status: 'Activo', joinDate: '11/08/2023' },
        { id: 4, name: 'Martín Suarez', plan: 'Premium 40g', status: 'Activo', joinDate: '02/11/2023' },
        { id: 5, name: 'Sofía Reyes', plan: 'Básico 20g', status: 'Activo', joinDate: '14/12/2023' },
    ],
    feed: [
        { id: 1, user: 'Club Verde', avatar: 'C', image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600&h=400&fit=crop', likes: 24, text: 'Nuevo taller de cultivo exterior este sábado. Los esperamos a todos para compartir mates y conocimientos. 🌱✨' },
        { id: 2, user: 'Green Co. Store', avatar: 'G', image: 'https://images.unsplash.com/photo-1506617420156-8e4536971650?w=600&h=400&fit=crop', likes: 18, text: 'Ya llegaron las nuevas genéticas para la temporada. Conseguí los nuevos accesorios en nuestra tienda legal.' }
    ],
    library: [
        { id: 1, title: 'Guía de cultivo Indoor: Primeros Pasos', type: 'Guía', image: 'https://images.unsplash.com/photo-1495908333425-29a1e0918c5f?w=400&h=250&fit=crop', desc: 'Todo lo que necesitas saber para empezar tu primer cultivo de interior con éxito y sin errores comunes.' },
        { id: 2, title: 'Recetario: Extracciones seguras', type: 'Receta', image: 'https://images.unsplash.com/photo-1607532941433-304659e8198a?w=400&h=250&fit=crop', desc: 'Paso a paso fácil y seguro para crear tus propias extracciones en casa.' },
        { id: 3, title: 'Marco Legal en Uruguay (Actualizado)', type: 'Documento', image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&h=250&fit=crop', desc: 'Conocé tus derechos y obligaciones como socio o cultivador.' }
    ],
    store: [
        { id: 1, name: 'Triturador Cerámico Premium', price: '$850', image: 'https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=300&h=300&fit=crop' },
        { id: 2, name: 'Papel Orgánico x5 (Pack)', price: '$250', image: 'https://images.unsplash.com/photo-1628144299949-86b24d9d15e9?w=300&h=300&fit=crop' },
        { id: 3, name: 'Bandeja Metálica Diseño', price: '$550', image: 'https://images.unsplash.com/photo-1502920514313-525810c2a66e?w=300&h=300&fit=crop' },
        { id: 4, name: 'Kit de Limpieza para Vidrio', price: '$420', image: 'https://images.unsplash.com/photo-1622340578644-8cb3b80eb1de?w=300&h=300&fit=crop' },
    ],
    plans: [
        { id: 1, name: 'Plan Starter SaaS', price: '$49/mes', users: 'Hasta 50 socios', features: ['Gestión de socios básica', 'Registro de cobros', 'Panel administrativo', 'Soporte email'] },
        { id: 2, name: 'Plan Growth SaaS', price: '$99/mes', users: 'Hasta 200 socios', features: ['Todo lo del plan Starter', 'Tienda virtual legal', 'App de comunidad (Feed)', 'Biblioteca de contenido'] },
        { id: 3, name: 'Plan Enterprise', price: 'Consultar', users: 'Ilimitados', features: ['Todo lo del plan Growth', 'Marca blanca (App propia)', 'Soporte 24/7 prioritario', 'Asesoría legal incluida'] }
    ]
};

const appContainer = document.getElementById('app');

// Router Main Function
function render() {
    if (!currentState.isAuthenticated) {
        renderLogin();
    } else {
        renderDashboard();
    }
}

// Authentication View
function renderLogin() {
    appContainer.innerHTML = `
        <div class="landing-container">
            <nav class="landing-nav">
                <div class="auth-logo">
                    <i class="ri-leaf-fill"></i> Prendé
                </div>
                <div class="nav-buttons">
                    <button class="btn secondary btn-sm" onclick="login('member')">Soy Socio</button>
                    <button class="btn btn-sm" onclick="login('admin')">Acceso Club</button>
                </div>
            </nav>
            
            <main class="landing-hero">
                <div class="hero-content">
                    <span class="badge">Gestión y Comunidad en un solo lugar</span>
                    <h1 class="hero-title">El software de gestión<br>que tu club merece.</h1>
                    <p class="hero-subtitle">Simplificá la cuota social, fidelizá a tus miembros y cumplí con la normativa. Una plataforma premium, segura y pensada para crecer.</p>
                    
                    <div class="hero-cta">
                        <button class="btn btn-large" onclick="login('admin')"><i class="ri-rocket-line"></i> Probar Demo Club</button>
                        <button class="btn secondary btn-large" onclick="login('member')"><i class="ri-smartphone-line"></i> Ver Vista Socio</button>
                    </div>
                </div>
                
                <div class="hero-features">
                    <div class="feature-card">
                        <div class="feature-icon"><i class="ri-group-line"></i></div>
                        <h3>Gestión Inteligente</h3>
                        <p>Control de cuotas, stock y miembros de forma automatizada y sin complicaciones.</p>
                    </div>
                    <div class="feature-card">
                        <div class="feature-icon"><i class="ri-layout-masonry-line"></i></div>
                        <h3>Comunidad Privada</h3>
                        <p>Feed exclusivo para interactuar con tus socios al estilo de tu red social favorita.</p>
                    </div>
                    <div class="feature-card">
                        <div class="feature-icon"><i class="ri-shopping-bag-line"></i></div>
                        <h3>Tienda Integrada</h3>
                        <p>Ofrecé accesorios y merchandising oficial 100% legal desde la misma app.</p>
                    </div>
                </div>
            </main>
        </div>
    `;
}

// Set global functions for inline onclick handlers
window.login = function(role) {
    currentState.isAuthenticated = true;
    currentState.role = role;
    currentState.currentView = role === 'admin' ? 'dashboard' : 'community';
    render();
}

window.logout = function() {
    currentState.isAuthenticated = false;
    currentState.role = null;
    render();
}

window.navigate = function(view) {
    currentState.currentView = view;
    renderDashboard();
}

// Layout Render function
function renderDashboard() {
    const isAdmin = currentState.role === 'admin';
    const menuItems = isAdmin ? [
        { id: 'dashboard', icon: 'ri-dashboard-line', label: 'Panorama' },
        { id: 'members', icon: 'ri-group-line', label: 'Socios' },
        { id: 'quotas', icon: 'ri-money-dollar-circle-line', label: 'Cobros y Cuotas' },
        { id: 'store-admin', icon: 'ri-shopping-bag-line', label: 'Tienda Legal' },
        { id: 'saas', icon: 'ri-rocket-line', label: 'Planes SaaS' },
    ] : [
        { id: 'community', icon: 'ri-layout-masonry-line', label: 'Comunidad' },
        { id: 'content', icon: 'ri-book-read-line', label: 'Biblioteca' },
        { id: 'store', icon: 'ri-shopping-cart-2-line', label: 'Tienda Legal' },
        { id: 'my-plan', icon: 'ri-user-star-line', label: 'Mi Membresía' },
    ];

    const sidebar = `
        <div class="sidebar">
            <div class="sidebar-logo">
                <i class="ri-leaf-fill"></i> Prendé
            </div>
            <ul class="nav-menu">
                ${menuItems.map(item => `
                    <li class="nav-item">
                        <a class="nav-link ${currentState.currentView === item.id ? 'active' : ''}" onclick="navigate('${item.id}')">
                            <i class="${item.icon}"></i> ${item.label}
                        </a>
                    </li>
                `).join('')}
            </ul>
            <div class="user-profile-sm" onclick="logout()">
                <div class="avatar">${isAdmin ? 'C' : 'S'}</div>
                <div>
                    <div style="font-weight: 600; font-size: 0.95rem; color: var(--color-text-dark);">${isAdmin ? 'Club Admin' : 'Socio VIP'}</div>
                    <div style="font-size: 0.8rem; color: var(--color-terracotta);">Cerrar sesión</div>
                </div>
            </div>
        </div>
    `;

    const mainContent = `
        <div class="main-content">
            ${getViewContent()}
        </div>
    `;

    appContainer.innerHTML = `
        <div class="dashboard">
            ${sidebar}
            ${mainContent}
        </div>
    `;
}

// Content Router
function getViewContent() {
    const view = currentState.currentView;
    let contentHtml = '';

    switch(view) {
        case 'dashboard':
            contentHtml = `
                <div class="top-bar">
                    <div>
                        <h1 class="page-title">Bienvenido, Club Admin</h1>
                        <p style="color: var(--color-text-light); margin-top: 5px;">Tu resumen de actividad de la semana.</p>
                    </div>
                    <div style="display: flex; gap: 10px;">
                        <button class="btn secondary" style="width: auto; margin-bottom: 0; padding: 10px 16px;">
                            <i class="ri-download-line"></i> Reporte
                        </button>
                        <button class="btn" style="width: auto; margin-bottom: 0; padding: 10px 16px;">
                            <i class="ri-add-line"></i> Nuevo Ingreso
                        </button>
                    </div>
                </div>

                <div class="kpi-grid" style="margin-bottom: 2.5rem;">
                    <div class="kpi-card">
                        <div class="kpi-header">
                            <p class="kpi-title">Socios Activos</p>
                            <div class="kpi-icon"><i class="ri-group-line"></i></div>
                        </div>
                        <h3 class="kpi-value">142</h3>
                        <p class="kpi-trend positive"><i class="ri-arrow-right-up-line"></i> +5 este mes</p>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-header">
                            <p class="kpi-title">Ingresos Mensuales</p>
                            <div class="kpi-icon" style="color: var(--color-terracotta); background: #fbeee6;"><i class="ri-money-dollar-circle-line"></i></div>
                        </div>
                        <h3 class="kpi-value">$45.200</h3>
                        <p class="kpi-trend positive"><i class="ri-arrow-right-up-line"></i> +12% vs mes anterior</p>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-header">
                            <p class="kpi-title">Disponibilidad</p>
                            <div class="kpi-icon" style="color: #4A7A61; background: #e2ede7;"><i class="ri-plant-line"></i></div>
                        </div>
                        <h3 class="kpi-value">12.5 kg</h3>
                        <p class="kpi-trend neutral"><i class="ri-subtract-line"></i> Nivel óptimo</p>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-header">
                            <p class="kpi-title">Cuotas Pendientes</p>
                            <div class="kpi-icon" style="color: #E65100; background: #FFF3E0;"><i class="ri-alarm-warning-line"></i></div>
                        </div>
                        <h3 class="kpi-value">18</h3>
                        <p class="kpi-trend negative"><i class="ri-error-warning-line"></i> Requieren atención</p>
                    </div>
                </div>
                
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                    <h2 style="font-size: 1.4rem; color: var(--color-text-dark); font-weight: 600;">Últimos Socios Activos</h2>
                    <a href="#" onclick="navigate('members')" style="color: var(--color-green); font-weight: 500; font-size: 0.95rem; text-decoration: none;">Ver todos</a>
                </div>
                
                <div class="table-card">
                    <table class="modern-table">
                        <thead>
                            <tr>
                                <th>Nombre</th>
                                <th>Plan</th>
                                <th>Fecha Alta</th>
                                <th>Estado</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${mockData.members.slice(0,3).map(m => `
                                <tr>
                                    <td>
                                        <div style="display: flex; align-items: center; gap: 12px;">
                                            <div class="avatar-sm">${m.name.charAt(0)}</div>
                                            <span style="font-weight:600; color: var(--color-text-dark);">${m.name}</span>
                                        </div>
                                    </td>
                                    <td><span style="color: var(--color-text-light); font-weight: 500;">${m.plan}</span></td>
                                    <td><span style="color: var(--color-text-light);">${m.joinDate}</span></td>
                                    <td><span class="status-badge ${m.status === 'Activo' ? 'status-active' : 'status-pending'}">
                                        <i class="ri-checkbox-circle-fill" style="display: ${m.status==='Activo'?'inline-block':'none'}; margin-right: 2px;"></i>
                                        <i class="ri-time-fill" style="display: ${m.status==='Pendiente'?'inline-block':'none'}; margin-right: 2px;"></i>
                                        ${m.status}
                                    </span></td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            `;
            break;

        case 'members':
            contentHtml = `
                <div class="top-bar">
                    <div>
                        <h1 class="page-title">Directorio de Socios</h1>
                        <p style="color: var(--color-text-light); margin-top: 5px;">Gestioná la información de tus miembros de forma segura.</p>
                    </div>
                    <div style="display: flex; gap: 10px;">
                        <button class="btn secondary" style="width: auto; margin-bottom: 0; padding: 10px 16px;">
                            <i class="ri-filter-3-line"></i> Filtrar
                        </button>
                        <button class="btn" style="width: auto; margin-bottom: 0; padding: 10px 16px;">
                            <i class="ri-user-add-line"></i> Nuevo Socio
                        </button>
                    </div>
                </div>
                
                <div class="table-card">
                    <div style="padding: 1.5rem; border-bottom: 1px solid var(--color-border); display: flex; justify-content: space-between; align-items: center;">
                        <div class="search-bar">
                            <i class="ri-search-line"></i>
                            <input type="text" placeholder="Buscar socio por nombre..." style="border: none; outline: none; background: transparent; width: 250px;">
                        </div>
                    </div>
                    <table class="modern-table">
                        <thead>
                            <tr>
                                <th>Socio</th>
                                <th>Membresía</th>
                                <th>Ingreso</th>
                                <th>Estado</th>
                                <th style="text-align: right;">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${mockData.members.map(m => `
                                <tr>
                                    <td>
                                        <div style="display: flex; align-items: center; gap: 12px;">
                                            <div class="avatar-sm">${m.name.charAt(0)}</div>
                                            <div>
                                                <div style="font-weight:600; color: var(--color-text-dark);">${m.name}</div>
                                                <div style="font-size: 0.8rem; color: var(--color-text-light);">ID: #${String(m.id).padStart(4, '0')}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td><span style="font-weight: 500; color: var(--color-text-dark);">${m.plan}</span></td>
                                    <td><span style="color: var(--color-text-light);">${m.joinDate}</span></td>
                                    <td><span class="status-badge ${m.status === 'Activo' ? 'status-active' : 'status-pending'}">
                                        <i class="ri-checkbox-circle-fill" style="display: ${m.status==='Activo'?'inline-block':'none'}; margin-right: 2px;"></i>
                                        <i class="ri-time-fill" style="display: ${m.status==='Pendiente'?'inline-block':'none'}; margin-right: 2px;"></i>
                                        ${m.status}
                                    </span></td>
                                    <td style="text-align: right;">
                                        <div class="action-menu">
                                            <button class="icon-btn"><i class="ri-eye-line"></i></button>
                                            <button class="icon-btn"><i class="ri-file-edit-line"></i></button>
                                            <button class="icon-btn"><i class="ri-more-2-fill"></i></button>
                                        </div>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            `;
            break;

        case 'community':
            contentHtml = `
                <div class="top-bar">
                    <h1 class="page-title">Feed de la Comunidad</h1>
                </div>
                <div class="feed-container">
                    ${mockData.feed.map(post => `
                        <div class="post-card">
                            <div class="post-header">
                                <div class="post-user-info">
                                    <div class="post-avatar">${post.avatar}</div>
                                    <div>
                                        <div class="post-user-name">${post.user}</div>
                                        <div class="post-time">Hace 2 horas</div>
                                    </div>
                                </div>
                                <div class="post-options">
                                    <i class="ri-more-fill"></i>
                                </div>
                            </div>
                            
                            <div class="post-image-wrapper">
                                <img src="${post.image}" class="post-image" alt="Post">
                            </div>
                            
                            <div class="post-actions-bar">
                                <div class="post-actions-left">
                                    <button class="action-btn action-like ${post.id === 1 ? 'liked' : ''}">
                                        <i class="ri-heart-3-${post.id === 1 ? 'fill' : 'line'}"></i>
                                        <span>${post.likes}</span>
                                    </button>
                                    <button class="action-btn action-comment">
                                        <i class="ri-chat-3-line"></i>
                                        <span>${post.id === 1 ? '5' : '2'}</span>
                                    </button>
                                    <button class="action-btn">
                                        <i class="ri-send-plane-line"></i>
                                    </button>
                                </div>
                                <div class="post-actions-right">
                                    <button class="action-btn">
                                        <i class="ri-bookmark-line"></i>
                                    </button>
                                </div>
                            </div>
                            
                            <div class="post-text-content">
                                <span class="author">${post.user}</span>${post.text}
                            </div>
                            
                            <div class="post-comments-section">
                                <span class="view-all-comments">Ver los ${post.id === 1 ? '5' : '2'} comentarios</span>
                                <div class="comment">
                                    <span class="comment-author">Socio VIP</span>
                                    <span class="comment-text">¡Ahí nos vemos! Llevo bizcochos 🥐</span>
                                </div>
                                ${post.id === 1 ? `
                                <div class="comment">
                                    <span class="comment-author">Ana Gómez</span>
                                    <span class="comment-text">Qué buena info, me sumo.</span>
                                </div>
                                ` : ''}
                            </div>
                            
                            <div class="add-comment-wrapper">
                                <i class="ri-emotion-line" style="font-size: 1.4rem; color: var(--color-text-light); cursor: pointer;"></i>
                                <input type="text" class="add-comment-input" placeholder="Agrega un comentario...">
                                <button class="add-comment-btn">Publicar</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;
            break;

        case 'content':
            contentHtml = `
                <div class="top-bar">
                    <div>
                        <h1 class="page-title">Biblioteca Educativa</h1>
                        <p style="color: var(--color-text-light); margin-top: 5px;">Recursos, manuales y recetas exclusivas para socios.</p>
                    </div>
                </div>
                <div class="grid-container">
                    ${mockData.library.map(item => `
                        <div class="card" style="padding: 1.2rem;">
                            <img src="${item.image}" class="content-img" alt="${item.title}">
                            <div class="content-tag">${item.type}</div>
                            <h3 style="margin-bottom: 8px; font-size: 1.2rem; color: var(--color-text-dark);">${item.title}</h3>
                            <p style="color: var(--color-text-light); font-size: 0.95rem; line-height: 1.4;">${item.desc}</p>
                        </div>
                    `).join('')}
                </div>
            `;
            break;

        case 'store':
        case 'store-admin':
            contentHtml = `
                <div class="top-bar">
                    <div>
                        <h1 class="page-title">${view === 'store' ? 'Tienda de Accesorios (Legal)' : 'Gestión de Tienda'}</h1>
                        <p style="color: var(--color-text-light); margin-top: 5px;">${view === 'store' ? 'Merchandising oficial y accesorios permitidos.' : 'Administra tus productos para venta cruzada.'}</p>
                    </div>
                    ${view === 'store-admin' ? '<button class="btn" style="width: auto; margin-bottom: 0;"><i class="ri-add-line"></i> Agregar Producto</button>' : ''}
                </div>
                <div class="grid-container">
                    ${mockData.store.map(item => `
                        <div class="card" style="display: flex; flex-direction: column;">
                            <img src="${item.image}" class="content-img" style="height: 220px;" alt="${item.name}">
                            <h3 style="margin-bottom: 4px; font-size: 1.2rem; color: var(--color-text-dark); flex: 1;">${item.name}</h3>
                            <div class="price">${item.price}</div>
                            ${view === 'store' 
                                ? '<button class="btn" style="width: 100%; margin-bottom: 0;"><i class="ri-shopping-cart-line"></i> Agregar al carrito</button>' 
                                : '<button class="btn secondary" style="width: 100%; margin-bottom: 0; padding: 10px;"><i class="ri-edit-line"></i> Editar</button>'}
                        </div>
                    `).join('')}
                </div>
            `;
            break;

        case 'saas':
            contentHtml = `
                <div class="top-bar" style="justify-content: center; text-align: center; margin-bottom: 3rem;">
                    <div>
                        <h1 class="page-title">Moderniza tu Club con Prendé</h1>
                        <p style="color: var(--color-text-light); margin-top: 5px; font-size: 1.1rem;">Elegí el plan que mejor se adapte al tamaño de tu base de socios.</p>
                    </div>
                </div>
                <div class="grid-container" style="align-items: stretch;">
                    ${mockData.plans.map((plan, index) => `
                        <div class="card" style="display: flex; flex-direction: column; position: relative; ${index === 1 ? 'border: 2px solid var(--color-green); transform: scale(1.03);' : ''}">
                            ${index === 1 ? '<div style="position: absolute; top: -14px; left: 50%; transform: translateX(-50%); background: var(--color-green); color: white; padding: 4px 12px; border-radius: 20px; font-size: 0.8rem; font-weight: 600;">MÁS POPULAR</div>' : ''}
                            <h2 style="color: var(--color-text-dark); margin-bottom: 0.5rem; font-size: 1.5rem;">${plan.name}</h2>
                            <p style="font-weight: 500; margin-bottom: 1.5rem; color: var(--color-text-light);">${plan.users}</p>
                            <div style="font-size: 2.5rem; font-weight: 700; color: var(--color-green); margin-bottom: 1.5rem;">${plan.price}</div>
                            
                            <ul style="list-style: none; margin-bottom: 2rem; flex: 1;">
                                ${plan.features.map(f => `
                                    <li class="plan-feature">
                                        <i class="ri-checkbox-circle-fill"></i> 
                                        <span style="font-weight: 500;">${f}</span>
                                    </li>
                                `).join('')}
                            </ul>
                            <button class="btn ${index === 1 ? '' : 'secondary'}" style="margin-bottom: 0;">Seleccionar Plan</button>
                        </div>
                    `).join('')}
                </div>
            `;
            break;

        case 'quotas':
            contentHtml = `
                <div class="top-bar">
                    <div>
                        <h1 class="page-title">Cobro de Cuotas</h1>
                        <p style="color: var(--color-text-light); margin-top: 5px;">Mantené la salud financiera de tu club al día.</p>
                    </div>
                </div>
                <div class="card" style="margin-bottom: 1.5rem;">
                    <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--color-border); padding-bottom: 1.5rem; margin-bottom: 1.5rem;">
                        <div>
                            <h3 style="margin-bottom: 8px; font-size: 1.4rem;">Cuota Social - Marzo 2024</h3>
                            <p style="color: var(--color-text-light); font-weight: 500;"><i class="ri-calendar-line"></i> Vencimiento: 10 de Marzo</p>
                        </div>
                        <div style="text-align: right;">
                            <span class="status-badge status-active" style="margin-bottom: 8px; font-size: 1rem;">Cobrado: 85 / 142 socios</span>
                            <div class="price" style="margin: 0;">Recaudado: $28.500</div>
                        </div>
                    </div>
                    <div style="display: flex; gap: 1rem;">
                        <button class="btn" style="width: auto; margin: 0;"><i class="ri-notification-3-line"></i> Enviar Recordatorios</button>
                        <button class="btn secondary" style="width: auto; margin: 0;"><i class="ri-download-line"></i> Exportar Reporte</button>
                    </div>
                </div>
            `;
            break;

        case 'my-plan':
             contentHtml = `
                <div class="top-bar">
                    <h1 class="page-title">Mi Membresía</h1>
                </div>
                <div class="card" style="max-width: 600px;">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 1px solid var(--color-border); padding-bottom: 1.5rem; margin-bottom: 1.5rem;">
                        <div>
                            <p style="color: var(--color-text-light); font-weight: 500; text-transform: uppercase; font-size: 0.8rem; margin-bottom: 4px;">Plan Actual</p>
                            <h2 style="font-size: 1.8rem; color: var(--color-text-dark); margin-bottom: 4px;">Premium 40g</h2>
                            <p style="color: var(--color-text-light);"><i class="ri-checkbox-circle-fill" style="color: var(--color-green);"></i> Socio activo desde 2023</p>
                        </div>
                        <span class="status-badge status-active" style="padding: 8px 16px;">Al día</span>
                    </div>
                    <div style="margin-bottom: 2.5rem;">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-weight: 500;">
                            <span>Consumo mensual permitido</span>
                            <span style="color: var(--color-green);">18g retirados / 40g total</span>
                        </div>
                        <div style="width: 100%; height: 12px; background: #e8e3da; border-radius: 6px; overflow: hidden;">
                            <div style="width: 45%; height: 100%; background: var(--color-green); border-radius: 6px;"></div>
                        </div>
                        <p style="font-size: 0.85rem; color: var(--color-text-light); margin-top: 10px;">Tu cupo se renueva el 1er día de cada mes.</p>
                    </div>
                    <div style="display: flex; gap: 1rem;">
                        <button class="btn" style="flex: 1; margin: 0;"><i class="ri-calendar-check-line"></i> Agendar Turno</button>
                        <button class="btn secondary" style="flex: 1; margin: 0;"><i class="ri-history-line"></i> Historial</button>
                    </div>
                </div>
            `;
            break;
            
        default:
            contentHtml = `
                <div class="top-bar">
                    <h1 class="page-title">Sección en construcción</h1>
                </div>
                <div class="card" style="text-align: center; padding: 4rem 2rem;">
                    <i class="ri-tools-line" style="font-size: 4rem; color: var(--color-terracotta); margin-bottom: 1rem;"></i>
                    <h2>Próximamente</h2>
                    <p style="color: var(--color-text-light); margin-top: 10px;">Estamos trabajando en esta funcionalidad para la demo.</p>
                </div>
            `;
    }

    return contentHtml;
}

// Ensure the initial state is loaded when the DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    render();
});