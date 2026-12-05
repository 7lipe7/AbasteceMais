import { useState } from 'react';
import { compararCombustiveis } from './comparator/fuelCalc';


/** Converte o texto do input em número válido (> 0) ou null. */
function parsePositivo(valor: string): number | null {
  if (valor.trim() === '') return null;
  const numero = Number(valor);
  return Number.isFinite(numero) && numero > 0 ? numero : null;
}

/** Formata um número como moeda brasileira (R$). */
function brl(valor: number): string {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export default function App() {
  const [gasolinaPrecoLitro, setGasolinaPrecoLitro] = useState('');
  const [etanolPrecoLitro, setEtanolPrecoLitro] = useState('');
  const [gasolinaKmPorLitro, setGasolinaKmPorLitro] = useState('');
  const [etanolKmPorLitro, setEtanolKmPorLitro] = useState('');

  const gasolinaPreco = parsePositivo(gasolinaPrecoLitro);
  const etanolPreco = parsePositivo(etanolPrecoLitro);
  const gasolinaConsumo = parsePositivo(gasolinaKmPorLitro);
  const etanolConsumo = parsePositivo(etanolKmPorLitro);

  const resultado =
    gasolinaPreco !== null &&
      etanolPreco !== null &&
      gasolinaConsumo !== null &&
      etanolConsumo !== null
      ? compararCombustiveis({
        gasolinaPrecoLitro: gasolinaPreco,
        etanolPrecoLitro: etanolPreco,
        gasolinaKmPorLitro: gasolinaConsumo,
        etanolKmPorLitro: etanolConsumo,
      })
      : null;

  const melhorRotulo =
    resultado?.melhorCombustivel === 'etanol' ? 'Etanol' : 'Gasolina';

  return (
    <main className="aplicativo">
      <header className="barra-superior">
        <div className="marca">
          <div className="marca-simbolo" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M7 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M5 21h14M9 7h6M9 11h6M8 21v-6h8v6M17 7h1.5a2.5 2.5 0 0 1 2.5 2.5V14a2 2 0 0 1-2 2h-2" />
            </svg>
          </div>
          <div className="marca-texto">
            <p className="destaque">Calculadora de combustível</p>
            <h1>Abastece<span>Mais</span></h1>
          </div>
        </div>

      </header>

      <section className="introducao">
        <span className="etiqueta-introducao">Decisão rápida</span>
        <h2>Qual combustível vale mais a pena?</h2>
        <p>Informe os preços e o consumo do seu veículo. A comparação considera o custo real por quilômetro, não apenas o preço no posto.</p>
      </section>

      <div className="grade-aplicativo">
        <section className="painel painel-formulario">
          <div className="titulo-painel">
            <span>01</span>
            <div><p>Dados do veículo</p><h3>Preencha os valores</h3></div>
          </div>

          <form className="grade-campos" onSubmit={(e) => e.preventDefault()}>
            <div className="campo">
              <label className="rotulo-campo" htmlFor="precoGasolina">
                <span className="icone-combustivel gasolina" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="M7 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M5 21h14M9 7h6M9 11h6" /></svg>
                </span>
                Preço da gasolina
              </label>
              <div className="caixa-input">
                <input id="precoGasolina" type="number" min="0" step="0.01" inputMode="decimal" placeholder="5,00" value={gasolinaPrecoLitro} onChange={(e) => setGasolinaPrecoLitro(e.target.value)} />
                <span>R$/L</span>
              </div>
            </div>

            <div className="campo">
              <label className="rotulo-campo" htmlFor="precoEtanol">
                <span className="icone-combustivel etanol" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11ZM9 17c1 1 5 1 6-1" /></svg>
                </span>
                Preço do etanol
              </label>
              <div className="caixa-input">
                <input id="precoEtanol" type="number" min="0" step="0.01" inputMode="decimal" placeholder="3,50" value={etanolPrecoLitro} onChange={(e) => setEtanolPrecoLitro(e.target.value)} />
                <span>R$/L</span>
              </div>
            </div>

            <div className="campo">
              <label className="rotulo-campo" htmlFor="consumoGasolina">Consumo com gasolina</label>
              <div className="caixa-input">
                <input id="consumoGasolina" type="number" min="0" step="0.1" inputMode="decimal" placeholder="12" value={gasolinaKmPorLitro} onChange={(e) => setGasolinaKmPorLitro(e.target.value)} />
                <span>km/L</span>
              </div>
            </div>

            <div className="campo">
              <label className="rotulo-campo" htmlFor="consumoEtanol">Consumo com etanol</label>
              <div className="caixa-input">
                <input id="consumoEtanol" type="number" min="0" step="0.1" inputMode="decimal" placeholder="8,5" value={etanolKmPorLitro} onChange={(e) => setEtanolKmPorLitro(e.target.value)} />
                <span>km/L</span>
              </div>


            </div>
            <div className="campo">
              <label className="rotulo-campo" htmlFor="consumoEtanol"></label>
              <div className="caixa-input">
               <select name="tipo-De-viagem" id="seletor-tipo">
                <option value="viagem">viagem em rodovia</option>
                <option value="cidade">uso de cidade</option>
               </select>
              </div>
            </div>
          </form>

          <div className="dica"><span>i</span><p><strong>Dica:</strong> use consumos médios obtidos nas mesmas condições de uso.</p></div>
        </section>

        <section className="cartao-resultado" aria-live="polite">
          <div className="linha-superior-resultados">
            <span>Resultado da comparação</span>
            <span className="selo">{resultado ? 'calculado' : 'aguardando'}</span>
          </div>
          <div className="vencedor">
            <div className="icone-vencedor" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="m5 13 4 4L19 7" /></svg>
            </div>
            <p>Compensa mais abastecer com</p>
            <h3>{resultado ? melhorRotulo : 'Aguardando'}</h3>
            {resultado && (
              <div className="economia"><strong>{resultado.percentualEconomia.toFixed(1)}%</strong><span>de economia por km</span></div>
            )}
          </div>

          {resultado ? (
            <>
              <div className="metricas">
                <div className="metrica"><span>Custo por km<br />Gasolina</span><strong>{brl(resultado.gasolina.custoPorKm)}</strong></div>
                <div className="metrica"><span>Custo por km<br />Etanol</span><strong>{brl(resultado.etanol.custoPorKm)}</strong></div>
                <div className="metrica"><span>Custo a 100 km<br />Gasolina</span><strong>{brl(resultado.gasolina.custoPor100Km)}</strong></div>
                <div className="metrica"><span>Custo a 100 km<br />Etanol</span><strong>{brl(resultado.etanol.custoPor100Km)}</strong></div>
              </div>
              <div className="equilibrio">
                <span>Preço de equilíbrio do etanol</span>
                <strong>{brl(resultado.precoEquilibrioEtanol)}</strong>
                <p>Etanol é vantajoso até este preço</p>
              </div>
            </>
          ) : (
            <div className="equilibrio">
              <span>Complete os quatro campos</span>
              <strong>—</strong>
              <p>O cálculo aparece automaticamente</p>
            </div>
          )}
        </section>
      </div>

      <footer>
        <div className="selo-regra">70%</div>
        <div><p>Regra prática do <span>etanol</span></p><strong>{resultado ? brl(resultado.regraPraticaEtanol) : '—'}</strong></div>
        <p className="nota-rodape">Referência rápida; o consumo real do seu veículo é a base mais precisa.</p>
      </footer>
    </main>
  );
}
