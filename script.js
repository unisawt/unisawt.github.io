
:root {
    --primary: #292078;
    --secondary: #4434B5;
    --light: #F5F3FC;
    --white: #FFFFFF;
    --text: #25233B;
    --muted: #77748B;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    scroll-behavior: smooth;
}

body {
    font-family: 'Poppins', sans-serif;
    color: var(--text);
    background: var(--white);
}

a {
    text-decoration: none;
}

/* NAVBAR */

.navbar {
    height: 90px;
    padding: 0 7%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: white;
    box-shadow: 0 3px 20px rgba(41,32,120,0.07);
    position: sticky;
    top: 0;
    z-index: 100;
}

.brand img {
    width: 105px;
    height: 70px;
    object-fit: contain;
}

.nav-links {
    display: flex;
    gap: 27px;
}

.nav-links a {
    color: var(--text);
    font-size: 13px;
    font-weight: 500;
    transition: .3s;
}

.nav-links a:hover {
    color: var(--secondary);
}

.nav-button, .primary-button {
    background: var(--primary);
    color: white;
    padding: 13px 22px;
    border-radius: 9px;
    font-size: 13px;
    font-weight: 600;
    transition: .3s;
}

.nav-button:hover, .primary-button:hover {
    background: var(--secondary);
    transform: translateY(-3px);
}

.menu-toggle {
    display: none;
}

/* HERO */

.hero {
    min-height: 610px;
    padding: 85px 9%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 55px;
    background: linear-gradient(135deg, #F5F3FC, #FFFFFF);
}

.hero-content {
    max-width: 590px;
}

.welcome, .section-heading span {
    color: var(--secondary);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 2px;
}

.hero h1 {
    font-size: clamp(35px, 5vw, 58px);
    line-height: 1.2;
    color: var(--primary);
    margin: 22px 0;
}

.hero h1 span {
    color: var(--secondary);
}

.hero-content > p {
    color: var(--muted);
    font-size: 15px;
    line-height: 1.9;
    margin-bottom: 30px;
}

.hero-buttons {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 15px;
}

.secondary-button {
    color: var(--primary);
    border: 1px solid #D8D2F1;
    padding: 12px 20px;
    border-radius: 9px;
    font-size: 13px;
    font-weight: 600;
}

.logo-card {
    width: 330px;
    padding: 25px;
    background: var(--primary);
    border-radius: 25px;
    text-align: center;
    box-shadow: 0 20px 50px rgba(41,32,120,.22);
}

.logo-card img {
    width: 100%;
    border-radius: 15px;
}

.logo-card p {
    color: white;
    margin-top: 15px;
    font-weight: 500;
}

/* SECTIONS */

.section {
    padding: 90px 9%;
}

.section-heading {
    text-align: center;
    max-width: 650px;
    margin: 0 auto 50px;
}

.section-heading h2 {
    color: var(--primary);
    font-size: 32px;
    margin: 13px 0;
}

.section-heading p {
    color: var(--muted);
    font-size: 14px;
    line-height: 1.8;
}

.about {
    background: white;
}

.about-card {
    max-width: 850px;
    margin: auto;
    padding: 35px;
    background: var(--light);
    border-radius: 18px;
    border-left: 5px solid var(--secondary);
}

.about-card h3 {
    color: var(--primary);
    margin-bottom: 12px;
}

.about-card p {
    color: var(--muted);
    font-size: 14px;
    line-height: 1.9;
}

/* SERVICES */

.services {
    background: var(--light);
}

.service-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
}

.service-card {
    background: white;
    padding: 28px 20px;
    border-radius: 15px;
    box-shadow: 0 5px 20px rgba(41,32,120,.05);
    transition: .3s;
}

.service-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 12px 30px rgba(41,32,120,.12);
}

.service-icon {
    font-size: 30px;
    margin-bottom: 18px;
}

.service-card h3 {
    color: var(--primary);
    font-size: 17px;
    margin-bottom: 10px;
}

.service-card p {
    color: var(--muted);
    font-size: 12px;
    line-height: 1.8;
}

/* HOW IT WORKS */

.how {
    text-align: center;
}

.steps {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 25px;
    margin-bottom: 40px;
}

.step {
    padding: 25px;
    background: var(--light);
    border-radius: 15px;
}

.step span {
    display: inline-block;
    font-size: 28px;
    color: var(--secondary);
    font-weight: 800;
    margin-bottom: 15px;
}

.step h3 {
    color: var(--primary);
    font-size: 16px;
    margin-bottom: 10px;
}

.step p {
    color: var(--muted);
    font-size: 13px;
}

/* CONTACT */

.contact {
    background: var(--light);
}

.contact-box {
    background: linear-gradient(120deg, #292078, #5140BD);
    color: white;
    padding: 60px 25px;
    border-radius: 22px;
    text-align: center;
}

.contact-box h2 {
    font-size: 30px;
    margin-bottom: 15px;
}

.contact-box p {
    font-size: 14px;
    margin-bottom: 28px;
    color: #E2DEFF;
}

.contact-button {
    display: inline-block;
    padding: 14px 25px;
    background: white;
    color: var(--primary);
    border-radius: 9px;
    font-weight: 700;
    font-size: 13px;
}

/* FOOTER */

footer {
    background: #1D1757;
    text-align: center;
    color: white;
    padding: 35px 15px;
}

footer img {
    width: 115px;
    height: 70px;
    object-fit: contain;
}

footer p {
    font-size: 12px;
    margin-top: 8px;
    color: #D8D3F4;
}

.copyright {
    margin-top: 22px;
    font-size: 11px;
}

/* RESPONSIVE */

@media (max-width: 1000px) {
    .nav-links {
        gap: 13px;
    }

    .service-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 760px) {
    .navbar {
        padding: 0 5%;
    }

    .menu-toggle {
        display: block;
        border: none;
        background: none;
        color: var(--primary);
        font-size: 27px;
        cursor: pointer;
    }

    .nav-links {
        display: none;
        position: absolute;
        top: 90px;
        left: 0;
        width: 100%;
        background: white;
        padding: 25px;
        flex-direction: column;
        box-shadow: 0 10px 20px rgba(0,0,0,.08);
    }

    .nav-links.active {
        display: flex;
    }

    .nav-button {
        display: none;
    }

    .hero {
        flex-direction: column;
        text-align: center;
        padding: 65px 6%;
    }

    .hero-buttons {
        justify-content: center;
    }

    .logo-card {
        width: min(300px, 100%);
    }

    .service-grid, .steps {
        grid-template-columns: 1fr;
    }

    .section {
        padding: 65px 6%;
    }

    .contact-box h2 {
        font-size: 23px;
    }
}
