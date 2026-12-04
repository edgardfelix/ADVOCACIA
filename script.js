/* =========================================================
   BASE JS: preloader + menu mobile + progresso do header
   Colar no INÍCIO do script.js (antes da Parte 2).
   ========================================================= */
(() => {
    const body = document.body;
    const root = document.documentElement;

    /* Preloader: remove após intro (2.1s) + cortina (0.9s) */
    const pre = document.getElementById('advPreloader');
    const intro = parseFloat(getComputedStyle(root).getPropertyValue('--intro')) || 2.1;
    const done = () => {
        body.classList.remove('is-loading');
        if (pre) pre.remove();
    };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) done();
    else setTimeout(done, (intro + 0.95) * 1000);

    /* Menu mobile */
    const burger = document.getElementById('advBurger');
    const nav = document.getElementById('advNav');
    if (burger && nav) {
        const setOpen = (open) => {
            burger.setAttribute('aria-expanded', String(open));
            burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
            body.style.overflow = open ? 'hidden' : '';
        };
        burger.addEventListener('click', () =>
            setOpen(burger.getAttribute('aria-expanded') !== 'true'));
        nav.querySelectorAll('a').forEach(a =>
            a.addEventListener('click', () => setOpen(false)));
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') setOpen(false);
        });
        matchMedia('(min-width: 1081px)').addEventListener('change', (e) => {
            if (e.matches) setOpen(false);
        });
    }

    /* Progresso de leitura (fallback para navegadores sem animation-timeline) */
    if (!CSS.supports('animation-timeline: scroll()')) {
        const header = document.getElementById('advHeader');
        let ticking = false;
        const update = () => {
            ticking = false;
            const max = root.scrollHeight - innerHeight;
            header.style.setProperty('--progress', max > 0 ? (scrollY / max).toFixed(4) : 0);
        };
        addEventListener('scroll', () => {
            if (!ticking) { ticking = true; requestAnimationFrame(update); }
        }, { passive: true });
        update();
    }
})();


/* =========================================================
   PARTE 2 (JS): reveal da seção de serviços + tilt/spotlight dos cards
   Colar no FINAL do script.js. Escopo isolado em #servicos.
   ========================================================= */
(() => {
    const section = document.querySelector('.adv-services');
    if (!section) return;

    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const items = section.querySelectorAll('[data-reveal]');

    /* Reveal com IntersectionObserver */
    if (reduce || !('IntersectionObserver' in window)) {
        section.classList.add('is-in');
        items.forEach(el => el.classList.add('is-in'));
    } else {
        const io = new IntersectionObserver((entries) => {
            entries.forEach(e => {
                if (!e.isIntersecting) return;
                e.target.classList.add('is-in');
                io.unobserve(e.target);
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

        io.observe(section);
        items.forEach(el => io.observe(el));
    }

    /* Luz que segue o cursor + inclinação sutil (apenas mouse) */
    if (reduce || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    section.querySelectorAll('.adv-card').forEach(card => {
        let raf = 0;

        card.addEventListener('pointermove', (ev) => {
            if (raf) return;
            raf = requestAnimationFrame(() => {
                raf = 0;
                const r = card.getBoundingClientRect();
                const x = (ev.clientX - r.left) / r.width;
                const y = (ev.clientY - r.top) / r.height;
                card.style.setProperty('--mx', `${x * 100}%`);
                card.style.setProperty('--my', `${y * 100}%`);
                card.style.setProperty('--rx', `${((x - 0.5) * 6).toFixed(2)}deg`);
                card.style.setProperty('--ry', `${((0.5 - y) * 6).toFixed(2)}deg`);
            });
        });

        card.addEventListener('pointerleave', () => {
            cancelAnimationFrame(raf);
            raf = 0;
            card.style.setProperty('--rx', '0deg');
            card.style.setProperty('--ry', '0deg');
        });
    });
})();


/* =========================================================
   PARTE 3 (JS): reveal de #sobre + profundidade da foto com o mouse
   ========================================================= */
(() => {
    const section = document.querySelector('.adv-about');
    if (!section) return;

    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const items = section.querySelectorAll('[data-reveal]');

    if (reduce || !('IntersectionObserver' in window)) {
        section.classList.add('is-in');
        items.forEach(el => el.classList.add('is-in'));
    } else {
        const io = new IntersectionObserver((entries) => {
            entries.forEach(e => {
                if (!e.isIntersecting) return;
                e.target.classList.add('is-in');
                io.unobserve(e.target);
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

        io.observe(section);
        items.forEach(el => io.observe(el));
    }

    /* Profundidade: a foto desloca em sentido oposto ao do cursor (apenas mouse) */
    if (reduce || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const fig = section.querySelector('.adv-about__figure');
    if (!fig) return;
    let raf = 0;

    fig.addEventListener('pointermove', (ev) => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
            raf = 0;
            const r = fig.getBoundingClientRect();
            fig.style.setProperty('--px', (((ev.clientX - r.left) / r.width - 0.5) * 2).toFixed(3));
            fig.style.setProperty('--py', (((ev.clientY - r.top) / r.height - 0.5) * 2).toFixed(3));
        });
    });

    fig.addEventListener('pointerleave', () => {
        cancelAnimationFrame(raf);
        raf = 0;
        fig.style.setProperty('--px', 0);
        fig.style.setProperty('--py', 0);
    });
})();


/* =========================================================
   PARTE 4 (JS): reveal de #metodo + fallback da linha + tilt/spotlight
   ========================================================= */
(() => {
    const section = document.querySelector('.adv-method');
    if (!section) return;

    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const items = section.querySelectorAll('[data-reveal]');

    if (reduce || !('IntersectionObserver' in window)) {
        section.classList.add('is-in');
        items.forEach(el => el.classList.add('is-in'));
    } else {
        const io = new IntersectionObserver((entries) => {
            entries.forEach(e => {
                if (!e.isIntersecting) return;
                e.target.classList.add('is-in');
                io.unobserve(e.target);
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

        io.observe(section);
        items.forEach(el => io.observe(el));
    }

    /* Fallback: preenchimento da linha via scroll (sem animation-timeline) */
    const steps = section.querySelector('.adv-steps');
    if (steps && !reduce && !CSS.supports('animation-timeline: view()')) {
        let ticking = false;
        const update = () => {
            ticking = false;
            const r = steps.getBoundingClientRect();
            const p = (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.3);
            steps.style.setProperty('--prog', Math.min(1, Math.max(0, p)).toFixed(3));
        };
        addEventListener('scroll', () => {
            if (!ticking) { ticking = true; requestAnimationFrame(update); }
        }, { passive: true });
        update();
    }

    /* Luz que segue o cursor + inclinação sutil (apenas mouse) */
    if (reduce || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    section.querySelectorAll('.adv-card--step').forEach(card => {
        let raf = 0;

        card.addEventListener('pointermove', (ev) => {
            if (raf) return;
            raf = requestAnimationFrame(() => {
                raf = 0;
                const r = card.getBoundingClientRect();
                const x = (ev.clientX - r.left) / r.width;
                const y = (ev.clientY - r.top) / r.height;
                card.style.setProperty('--mx', `${x * 100}%`);
                card.style.setProperty('--my', `${y * 100}%`);
                card.style.setProperty('--rx', `${((x - 0.5) * 5).toFixed(2)}deg`);
                card.style.setProperty('--ry', `${((0.5 - y) * 5).toFixed(2)}deg`);
            });
        });

        card.addEventListener('pointerleave', () => {
            cancelAnimationFrame(raf);
            raf = 0;
            card.style.setProperty('--rx', '0deg');
            card.style.setProperty('--ry', '0deg');
        });
    });
})();


/* =========================================================
   PARTE 5 (JS): AVALIAÇÕES · leitura em foco guiada pelo scroll
   Colar no FINAL do script.js. Sem dependências.
   - Divide cada depoimento em palavras (--w)
   - Calcula progresso do scroll no palco fixo (--p, --a, --q)
   - Sem IntersectionObserver ou com reduced-motion: layout empilhado
   ========================================================= */
(() => {
    const section = document.querySelector('.adv-reviews');
    if (!section) return;

    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const items = section.querySelectorAll('[data-reveal]');

    /* Reveal do título */
    if (reduce || !('IntersectionObserver' in window)) {
        section.classList.add('is-in');
        items.forEach(el => el.classList.add('is-in'));
        return; /* modo empilhado: texto todo visível */
    }

    const io = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (!e.isIntersecting) return;
            e.target.classList.add('is-in');
            io.unobserve(e.target);
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    io.observe(section);
    items.forEach(el => io.observe(el));

    /* Palco */
    const track = section.querySelector('.adv-reviews__track');
    const stage = section.querySelector('.adv-reviews__stage');
    const figs = [...section.querySelectorAll('.adv-review')];
    const tabs = [...section.querySelectorAll('.adv-reviews__tab')];
    const letters = [...section.querySelectorAll('.adv-lens__letter')];
    if (!track || !stage || !figs.length) return;

    /* Divide em palavras (fração de 0 a .8 do progresso de leitura) */
    figs.forEach(fig => {
        const p = fig.querySelector('.adv-review__quote p');
        if (!p) return;
        const words = p.textContent.trim().split(/\s+/);
        p.textContent = '';
        words.forEach((word, k) => {
            const s = document.createElement('span');
            s.className = 'adv-w';
            s.style.setProperty('--w', ((k / words.length) * 0.8).toFixed(3));
            s.textContent = word;
            p.append(s, ' ');
        });
    });

    section.classList.add('is-stage');

    const N = figs.length;
    let last = -1;
    let ticking = false;

    const update = () => {
        ticking = false;
        const r = track.getBoundingClientRect();
        const total = Math.max(1, r.height - innerHeight);
        const p = Math.min(1, Math.max(0, -r.top / total));
        const s = p * N;
        const idx = Math.min(N - 1, Math.floor(s));
        const q = s - idx;

        stage.style.setProperty('--p', p.toFixed(4));

        figs.forEach((fig, i) => {
            const v = i < idx ? 1 : i > idx ? 0 : Math.min(1, q / 0.88);
            fig.style.setProperty('--q', v.toFixed(3));
        });

        if (idx === last) return;
        last = idx;
        stage.style.setProperty('--a', idx);
        figs.forEach((fig, i) => {
            fig.dataset.state = i < idx ? 'past' : i > idx ? 'next' : 'active';
        });
        tabs.forEach((t, i) => {
            if (i === idx) t.setAttribute('aria-current', 'true');
            else t.removeAttribute('aria-current');
        });
        letters.forEach((l, i) => l.classList.toggle('is-on', i === idx));
    };

    const request = () => {
        if (!ticking) { ticking = true; requestAnimationFrame(update); }
    };

    addEventListener('scroll', request, { passive: true });
    addEventListener('resize', request);

    /* Índice lateral: leva ao depoimento (já com o texto totalmente aceso) */
    tabs.forEach((tab, i) => {
        tab.addEventListener('click', () => {
            const r = track.getBoundingClientRect();
            const total = Math.max(1, r.height - innerHeight);
            const target = scrollY + r.top + total * ((i + 0.92) / N);
            scrollTo({ top: target, behavior: 'smooth' });
        });
    });

    update();
})();


/* =========================================================
   PARTE 6 (JS): artigos, CTA, contato, rodapé + scrollspy
   Colar no FINAL do script.js. Sem dependências.
   ========================================================= */

/* ---------- Reveal: #artigos, #cta, #contato e rodapé + spotlight dos artigos ---------- */
(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sections = document.querySelectorAll('.adv-articles, .adv-cta, .adv-contact, .adv-footer');
    if (!sections.length) return;

    if (reduce || !('IntersectionObserver' in window)) {
        sections.forEach(s => {
            s.classList.add('is-in');
            s.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('is-in'));
        });
    } else {
        const io = new IntersectionObserver((entries) => {
            entries.forEach(e => {
                if (!e.isIntersecting) return;
                e.target.classList.add('is-in');
                io.unobserve(e.target);
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

        sections.forEach(s => {
            io.observe(s);
            s.querySelectorAll('[data-reveal]').forEach(el => io.observe(el));
        });
    }

    /* Luz que segue o cursor nos artigos (apenas mouse) */
    if (reduce || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    document.querySelectorAll('.adv-article').forEach(card => {
        let raf = 0;
        card.addEventListener('pointermove', (ev) => {
            if (raf) return;
            raf = requestAnimationFrame(() => {
                raf = 0;
                const r = card.getBoundingClientRect();
                card.style.setProperty('--mx', `${((ev.clientX - r.left) / r.width) * 100}%`);
                card.style.setProperty('--my', `${((ev.clientY - r.top) / r.height) * 100}%`);
            });
        });
        card.addEventListener('pointerleave', () => {
            cancelAnimationFrame(raf);
            raf = 0;
        });
    });
})();


/* ---------- Scrollspy: destaca no menu a seção visível ---------- */
(() => {
    if (!('IntersectionObserver' in window)) return;

    const links = [...document.querySelectorAll('.adv-nav__link')];
    const map = new Map();
    links.forEach(a => {
        const sec = document.querySelector(a.getAttribute('href'));
        if (sec) map.set(sec, a);
    });
    if (!map.size) return;

    const set = (active) => {
        links.forEach(a => {
            const on = a === active;
            a.classList.toggle('is-active', on);
            if (on) a.setAttribute('aria-current', 'location');
            else a.removeAttribute('aria-current');
        });
    };

    /* faixa fina no centro da viewport: a seção que a cruza é a ativa */
    const io = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) set(map.get(e.target));
        });
    }, { rootMargin: '-45% 0px -50% 0px' });

    map.forEach((_, sec) => io.observe(sec));

    /* topo da página: nenhum link ativo */
    const hero = document.getElementById('inicio');
    if (hero) {
        new IntersectionObserver(([e]) => {
            if (e.isIntersecting) set(null);
        }, { rootMargin: '-45% 0px -50% 0px' }).observe(hero);
    }
})();


/* ---------- Formulário de contato ---------- */
(() => {
    const form = document.getElementById('advForm');
    const status = document.getElementById('advFormStatus');
    if (!form || !status) return;

    /* Para enviar a um servidor, informe a URL (ex.: Formspree, API própria).
       Vazio = abre o aplicativo de e-mail do visitante com a mensagem pronta. */
    const ENDPOINT = '';

    const onlyDigits = (v) => v.replace(/\D/g, '');

    const rules = {
        nome: (v) => v.trim().split(/\s+/).filter(Boolean).length >= 2 ? '' : 'Informe nome e sobrenome',
        email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'E-mail inválido',
        telefone: (v) => {
            const d = onlyDigits(v);
            return d.length === 10 || d.length === 11 ? '' : 'Telefone inválido';
        },
        area: (v) => v ? '' : 'Selecione uma área',
        lgpd: (_, el) => el.checked ? '' : 'Aceite o termo para enviar'
    };

    const touched = new Set();

    const show = (el, msg) => {
        const wrap = el.closest('.adv-field, .adv-check');
        if (!wrap) return;
        wrap.classList.toggle('is-invalid', !!msg);
        el.setAttribute('aria-invalid', msg ? 'true' : 'false');

        if (wrap.classList.contains('adv-check')) return; /* mensagem vai ao status */

        let err = wrap.querySelector('.adv-field__error');
        if (msg) {
            if (!err) {
                err = document.createElement('span');
                err.className = 'adv-field__error';
                err.id = `${el.id}-erro`;
                wrap.append(err);
                el.setAttribute('aria-describedby', err.id);
            }
            err.textContent = msg;
        } else if (err) {
            err.remove();
            el.removeAttribute('aria-describedby');
        }
    };

    const check = (el) => {
        const rule = rules[el.name];
        if (!rule) return '';
        const msg = rule(el.value, el);
        show(el, msg);
        return msg;
    };

    /* Máscara de telefone brasileiro */
    const phone = form.elements.telefone;
    if (phone) {
        phone.addEventListener('input', () => {
            const d = onlyDigits(phone.value).slice(0, 11);
            let out = d;
            if (d.length > 6) {
                const cut = d.length > 10 ? 7 : 6;
                out = `(${d.slice(0, 2)}) ${d.slice(2, cut)}-${d.slice(cut)}`;
            } else if (d.length > 2) {
                out = `(${d.slice(0, 2)}) ${d.slice(2)}`;
            }
            phone.value = out;
        });
    }

    /* Valida ao sair do campo; depois revalida enquanto digita */
    form.addEventListener('focusout', (e) => {
        const el = e.target;
        if (!rules[el.name]) return;
        touched.add(el.name);
        check(el);
    });
    form.addEventListener('input', (e) => {
        const el = e.target;
        if (touched.has(el.name)) check(el);
    });
    form.addEventListener('change', (e) => {
        if (rules[e.target.name]) check(e.target);
    });

    const setStatus = (msg, kind = '') => {
        status.textContent = msg;
        status.className = `adv-form__status${kind ? ` is-${kind}` : ''}`;
    };

    const btn = form.querySelector('button[type="submit"]');
    const busy = (on) => {
        if (!btn) return;
        if (on) btn.setAttribute('aria-busy', 'true');
        else btn.removeAttribute('aria-busy');
    };

    const buildMailto = (data) => {
        const mail = document.querySelector('.adv-contact__address a[href^="mailto:"]');
        const to = mail ? mail.getAttribute('href').replace('mailto:', '') : '';
        const subject = `Contato pelo site: ${data.area}`;
        const body = [
            `Nome: ${data.nome}`,
            `E-mail: ${data.email}`,
            `Telefone: ${data.telefone}`,
            `Área: ${data.area}`,
            '',
            data.mensagem || '(sem resumo)'
        ].join('\n');
        return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    };

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        let first = null;
        Object.keys(rules).forEach(name => {
            const el = form.elements[name];
            if (!el) return;
            touched.add(name);
            if (check(el) && !first) first = el;
        });

        if (first) {
            setStatus(first.name === 'lgpd'
                ? 'Aceite o termo de privacidade para enviar.'
                : 'Revise os campos destacados.', 'error');
            first.focus();
            return;
        }

        const data = Object.fromEntries(new FormData(form).entries());
        busy(true);
        setStatus('Enviando…');

        try {
            if (ENDPOINT) {
                const res = await fetch(ENDPOINT, {
                    method: 'POST',
                    headers: { Accept: 'application/json' },
                    body: new FormData(form)
                });
                if (!res.ok) throw new Error('http');
                setStatus('Mensagem enviada. Retornaremos em até um dia útil.', 'ok');
            } else {
                location.href = buildMailto(data);
                setStatus('Abrindo seu aplicativo de e-mail com a mensagem pronta para envio.', 'ok');
            }
            form.reset();
            touched.clear();
            form.querySelectorAll('.is-invalid').forEach(w => w.classList.remove('is-invalid'));
        } catch (err) {
            setStatus('Não foi possível enviar agora. Tente novamente ou ligue para o escritório.', 'error');
        } finally {
            busy(false);
        }
    });
})();