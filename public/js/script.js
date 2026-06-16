// Original site script migrated to public for the landing page
// (kept as-is to preserve behavior; React app will load landing via iframe)

const beatsData = [
    { id: 1, title: 'Midnight Vibes', artist: 'SoundLab Studios', genre: 'trap', price: 29, image: 'https://loremflickr.com/200/200/vinyl,record/all' },
    { id: 2, title: 'Reggaeton Flow', artist: 'Latino Beats', genre: 'reggaeton', price: 29, image: 'https://loremflickr.com/1200/600/music,studio/all' },
    { id: 3, title: 'Hip-Hop Thunder', artist: 'Street Beats', genre: 'hip-hop', price: 39, image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=250&h=150&fit=crop' },
    { id: 4, title: 'R&B Smooth', artist: 'Urban Sounds', genre: 'r-b', price: 49, image: 'https://loremflickr.com/400/250/microphone/all' },
    { id: 5, title: 'Trap Energy', artist: 'SoundLab Studios', genre: 'trap', price: 29, image: 'https://loremflickr.com/400/250/synthesizer/all' },
    { id: 6, title: 'Reggaeton Heat', artist: 'Latino Beats', genre: 'reggaeton', price: 29, image: 'https://images.unsplash.com/photo-1534439307853-a81b042d2d17?w=250&h=150&fit=crop' },
    { id: 7, title: 'Hip-Hop Classic', artist: 'Street Beats', genre: 'hip-hop', price: 39, image: 'https://loremflickr.com/400/250/sound,engineer/all' },
    { id: 8, title: 'R&B Passion', artist: 'Urban Sounds', genre: 'r-b', price: 49, image: 'https://loremflickr.com/200/200/vinyl,record/all' },
];

const beatsList = document.getElementById('beatsList');
const searchInput = document.getElementById('searchInput');
const playBtn = document.getElementById('playBtn');
const currentBeatTitle = document.getElementById('currentBeatTitle');

// Security helpers
function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>'"/]/g, function (s) {
        const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;', '/': '&#47;' };
        return map[s];
    });
}

function isHoneypotFilled(form) {
    // hidden fields named 'website' used as honeypot
    const hp = form.querySelector('input[name="website"]');
    return hp && hp.value.trim() !== '';
}

function checkRateLimit(formId, limit = 5, windowMs = 60 * 1000) {
    try {
        const key = `rl_${formId}`;
        const now = Date.now();
        const data = JSON.parse(sessionStorage.getItem(key) || '[]');
        const recent = data.filter(ts => now - ts < windowMs);
        if (recent.length >= limit) return false;
        recent.push(now);
        sessionStorage.setItem(key, JSON.stringify(recent));
        return true;
    } catch (e) {
        return true; // fail-open if storage unavailable
    }
}

function renderBeats(filter = 'todos', search = '') {
    if (!beatsList) return;
    beatsList.innerHTML = '';

    beatsData
        .filter(beat => {
            const matchGenre = filter === 'todos' || beat.genre === filter;
            const matchSearch = beat.title.toLowerCase().includes(search.toLowerCase());
            return matchGenre && matchSearch;
        })
        .forEach(beat => {
            const beatCard = document.createElement('div');
            beatCard.className = 'beat-card';
            beatCard.innerHTML = `
                <div class="beat-card-image" style="background-image: url('${beat.image}'); background-size: cover; background-position: center;"></div>
                <div class="beat-card-content">
                    <div class="beat-card-title">${beat.title}</div>
                    <div class="beat-card-artist">${beat.artist}</div>
                    <div class="beat-card-price">$${beat.price}</div>
                    <div class="beat-card-footer">
                        <button class="beat-play-btn" onclick="playBeat(${beat.id}, '${beat.title}')">Play Escuchar</button>
                        <button class="beat-buy-btn" onclick="buyBeat(${beat.id}, '${beat.title}')">🛒 Comprar</button>
                    </div>
                </div>
            `;
            beatsList.appendChild(beatCard);
        });
}

function playBeat(id, title) {
    if (currentBeatTitle) currentBeatTitle.textContent = title;
    if (playBtn) {
        playBtn.textContent = 'Pause';
        playBtn.style.background = 'linear-gradient(135deg, #ff6b6b, #ee5a52)';
    }
}

window.buyBeat = function(id, title) {
    alert(`¡Gracias por tu interés en "${title}"! Sistema de compra integrado próximamente.`);
}

window.selectLicense = function(type, price) {
    alert(`Licencia ${type.toUpperCase()} seleccionada - $${price}. Redirigiendo a checkout...`);
}

const beatsFilter = document.querySelector('.beats-filter');
if (beatsFilter) {
    beatsFilter.addEventListener('click', function(e) {
        if (e.target.classList.contains('filter-btn')) {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            renderBeats(e.target.dataset.genre, searchInput ? searchInput.value : '');
        }
    });
}

if (searchInput) {
    searchInput.addEventListener('input', function() {
        const activeGenreBtn = document.querySelector('.filter-btn.active');
        const activeGenre = activeGenreBtn ? activeGenreBtn.dataset.genre : 'todos';
        renderBeats(activeGenre, this.value);
    });
}

if (playBtn) {
    playBtn.addEventListener('click', function() {
        if (this.textContent === 'Play') {
            this.textContent = 'Pause';
            this.style.background = 'linear-gradient(135deg, #ff6b6b, #ee5a52)';
        } else {
            this.textContent = 'Play';
            this.style.background = 'linear-gradient(135deg, #00d4ff, #7c3aed)';
        }
    });
}

const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
    });

    navLinks.addEventListener('click', function(e) {
        if (e.target.tagName === 'A') {
            navLinks.classList.remove('active');
        }
    });
}

renderBeats();

let slideIndex = 0;
const slides = document.querySelectorAll('.carousel-slide');
const dots = document.querySelectorAll('.dot');

function mostrarImagen(n) {
    if (slides.length === 0) return;
    
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    if (n >= slides.length) slideIndex = 0;
    if (n < 0) slideIndex = slides.length - 1;
    
    slides[slideIndex].classList.add('active');
    dots[slideIndex].classList.add('active');
}

window.cambiarImagen = function(direccion) {
    mostrarImagen(slideIndex += direccion);
}

window.currentSlide = function(n) {
    mostrarImagen(slideIndex = n);
}

const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
if(prevBtn) prevBtn.addEventListener('click', () => cambiarImagen(-1));
if(nextBtn) nextBtn.addEventListener('click', () => cambiarImagen(1));

let usuariosRegistrados = [];
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function actualizarDOM(elementId, message, isError) {
    const el = document.getElementById(elementId);
    if (!el) return;
    // sanitize message before inserting into DOM
    el.textContent = escapeHtml(message);
    el.style.color = isError ? '#ff4757' : '#2ed573';
}

function limpiarErrores(formId) {
    const form = document.getElementById(formId);
    if (!form) return;
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => input.classList.remove('error-input'));
}

function marcarError(inputId) {
    const input = document.getElementById(inputId);
    if (input) input.classList.add('error-input');
}

function configurarFormulario(formId, suffix, campos, logicaExito) {
    const form = document.getElementById(formId);
    if(!form) return;

    // initialize supabase client if meta tags provided
    let supabase = null;
    try {
        const url = document.querySelector('meta[name="supabase-url"]')?.content;
        const key = document.querySelector('meta[name="supabase-anon-key"]')?.content;
        if (url && key && typeof window.supabase === 'undefined') {
            // if the UMD loaded, create client
            if (window.supabase) {
                supabase = window.supabase.createClient(url, key);
            } else if (window.supabaseJs) {
                supabase = window.supabaseJs.createClient(url, key);
            }
        } else if (url && key && typeof window.supabase !== 'undefined') {
            supabase = window.supabase;
            // ensure client instance
            if (!supabase.auth) supabase = window.supabase.createClient(url, key);
        }
    } catch (e) {
        console.warn('Supabase init error', e);
        supabase = null;
    }

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        limpiarErrores(formId);
        actualizarDOM(`error${suffix}`, '', false);
        actualizarDOM(`success${suffix}`, '', false);

        // basic anti-bot: honeypot
        if (isHoneypotFilled(form)) {
            // silently ignore
            return;
        }

        // basic client-side rate limit
        if (!checkRateLimit(formId)) {
            return actualizarDOM(`error${suffix}`, 'Demasiadas solicitudes. Intenta de nuevo más tarde.', true);
        }

        let hayErrores = false;
        let msjError = 'Todos los campos son obligatorios.';
        const valores = {};

        campos.forEach(campo => {
            const inputEl = document.getElementById(campo.id);
            if (!inputEl) return;
            // enforce maxlength
            if (inputEl.maxLength > 0 && inputEl.value.length > inputEl.maxLength) {
                inputEl.value = inputEl.value.slice(0, inputEl.maxLength);
            }
            const raw = inputEl.value.trim();
            const valor = escapeHtml(raw);
            valores[campo.nombre] = valor;

            if(!raw) {
                marcarError(campo.id);
                hayErrores = true;
            } else if(campo.esEmail && !emailRegex.test(raw)) {
                marcarError(campo.id);
                hayErrores = true;
                msjError = 'Formato de correo inválido.';
            }
        });

        if(hayErrores) {
            return actualizarDOM(`error${suffix}`, msjError, true);
        }

        // if supabase is available, handle known forms through it
        if (supabase) {
            if (formId === 'formInscripcion') {
                // sign up user
                (async () => {
                    try {
                        const { data, error } = await supabase.auth.signUp({
                            email: valores.email,
                            password: valores.password
                        }, { data: { name: valores.nombre } });
                        if (error) return actualizarDOM(`error${suffix}`, error.message || 'Error en registro', true);
                        actualizarDOM(`success${suffix}`, 'Registro enviado. Revisa tu email para confirmar.', false);
                        form.reset();
                    } catch (err) {
                        actualizarDOM(`error${suffix}`, 'Error al registrar usuario.', true);
                    }
                })();
                return;
            }

            if (formId === 'formLogin') {
                (async () => {
                    try {
                        const { data, error } = await supabase.auth.signInWithPassword({
                            email: valores.email,
                            password: valores.password
                        });
                        if (error) return actualizarDOM(`error${suffix}`, error.message || 'Error en login', true);
                        actualizarDOM(`success${suffix}`, 'Inicio de sesión correcto.', false);
                        form.reset();
                    } catch (err) {
                        actualizarDOM(`error${suffix}`, 'Error al iniciar sesión.', true);
                    }
                })();
                return;
            }

            if (formId === 'formContacto') {
                (async () => {
                    try {
                        const record = {
                            name: valores.nombre,
                            email: valores.email,
                            message: valores.mensaje,
                            created_at: new Date().toISOString()
                        };
                        const { data: insertData, error } = await supabase.from('contacts').insert([record]);
                        if (error) return actualizarDOM(`error${suffix}`, error.message || 'Error al enviar mensaje', true);
                        actualizarDOM(`success${suffix}`, '¡Mensaje enviado con éxito! Te contactaremos pronto.', false);
                        form.reset();
                    } catch (err) {
                        actualizarDOM(`error${suffix}`, 'Error al enviar mensaje.', true);
                    }
                })();
                return;
            }
        }

        // call success logic with sanitized valores and original form element (fallback)
        logicaExito(valores, form);
    });
}

configurarFormulario(
    'formInscripcion', 
    'Inscripcion',
    [
        { id: 'regNombre', nombre: 'nombre', esEmail: false },
        { id: 'regEmail', nombre: 'email', esEmail: true },
        { id: 'regPassword', nombre: 'password', esEmail: false }
    ],
    function(valores, form) {
        const nuevoUsuario = { id: Date.now(), ...valores };
        usuariosRegistrados.push(nuevoUsuario);
        console.log("Usuarios registrados:", usuariosRegistrados);
        actualizarDOM('successInscripcion', `¡Bienvenido ${valores.nombre}! Te has registrado correctamente.`, false);
        form.reset();
    }
);

configurarFormulario(
    'formLogin', 
    'Login',
    [
        { id: 'logEmail', nombre: 'email', esEmail: true },
        { id: 'logPassword', nombre: 'password', esEmail: false }
    ],
    function(valores, form) {
        const usuarioEncontrado = usuariosRegistrados.find(u => u.email === valores.email && u.password === valores.password);
        if(usuarioEncontrado) {
            actualizarDOM('successLogin', `¡Sesión iniciada! Bienvenido de nuevo.`, false);
            form.reset();
        } else {
            actualizarDOM('errorLogin', 'Credenciales incorrectas o usuario no registrado.', true);
        }
    }
);

configurarFormulario(
    'formContacto', 
    'Contacto',
    [
        { id: 'contNombre', nombre: 'nombre', esEmail: false },
        { id: 'contEmail', nombre: 'email', esEmail: true },
        { id: 'contMensaje', nombre: 'mensaje', esEmail: false }
    ],
    function(valores, form) {
        actualizarDOM('successContacto', '¡Mensaje enviado con éxito! Te contactaremos pronto.', false);
        form.reset();
    }
);
