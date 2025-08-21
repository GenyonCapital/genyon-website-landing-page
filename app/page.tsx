export default function Page(){
  return (
    <main>
      {/* HERO */}
      <section className="hero">
        <div className="container">
          <h1 style={{fontSize:'44px', lineHeight:1.1, marginBottom:12}}>O poder do GLP‑1 natural</h1>
          <p style={{maxWidth:760, margin:'0 auto 18px', color:'var(--muted)'}}>
            GENYON — sistema biológico inteligente. Ciência + natureza + inteligência a trabalharem dentro do teu corpo.
          </p>
          <div style={{display:'flex', gap:12, justifyContent:'center'}}>
            <a className="btn btn-primary" href="#cta">Quero resultados reais</a>
            <a className="btn btn-ghost" href="#science">Saber mais</a>
          </div>
        </div>
      </section>

      {/* Produtos */}
      <section className="container" id="science" style={{padding:'56px 0'}}>
        <div className="grid" style={{gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))'}}>
          <div className="card">
            <img src="/slimpro.svg" alt="SlimPro"/>
            <h3>SlimPro (AM) — GLP‑1 Boost</h3>
            <ul>
              <li>Menos fome e cravings</li>
              <li>Aceleração metabólica</li>
              <li>Energia estável</li>
            </ul>
          </div>
          <div className="card">
            <img src="/resetpro.svg" alt="ResetPro"/>
            <h3>ResetPro (PM) — Night Reset</h3>
            <ul>
              <li>Reparo intestinal</li>
              <li>Anti‑inflamação profunda</li>
              <li>Equilíbrio imune</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Selos */}
      <section className="container" style={{padding:'12px 0 48px'}}>
        <div style={{display:'flex', gap:18, flexWrap:'wrap', alignItems:'center', justifyContent:'center', opacity:.9}}>
          <img src="/selo_glp1.svg" alt="GLP‑1 Natural" height={56}/>
          <img src="/selo_ai.svg" alt="IA" height={56}/>
          <img src="/selo_gmp.svg" alt="GMP" height={56}/>
          <img src="/selo_capsulas.svg" alt="Cápsulas vegetais" height={56}/>
          <img src="/selo_natural.svg" alt="100% Natural" height={56}/>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="container" style={{padding:'0 0 64px', textAlign:'center'}}>
        <div className="card" style={{maxWidth:720, margin:'0 auto'}}>
          <h3 style={{fontSize:28, marginBottom:6}}>Pronto para começar?</h3>
          <p style={{color:'var(--muted)', marginBottom:14}}>Entra na lista privada e recebe as primeiras vagas.</p>
          <form action="https://formspree.io/f/xbjwzqyz" method="POST" style={{display:'flex', gap:10, justifyContent:'center', flexWrap:'wrap'}}>
            <input name="email" type="email" required placeholder="O teu melhor e‑mail" 
                   style={{padding:'12px 14px', borderRadius:10, border:'1px solid #253248', background:'transparent', color:'var(--ink)'}}/>
            <button className="btn btn-primary" type="submit">Entrar na lista</button>
          </form>
        </div>
      </section>

      <footer>
        <div className="container" style={{display:'flex', gap:16, justifyContent:'space-between', flexWrap:'wrap'}}>
          <span>© {new Date().getFullYear()} GENYON — Todos os direitos reservados</span>
          <span style={{color:'var(--muted)'}}>GMP • ISO • HACCP • EU/US/CA/AU</span>
        </div>
      </footer>
    </main>
  )
}