import { use, useState } from "react";

function Calculadora() {
  const [numero_1, setNumero1] = useState("");
  const [numero_2, setNumero2] = useState("");
  const [resultado, setResultado] = useState("0");
  const [mError, setMError] = useState("");

  const limpiar = ()=>{
    setNumero1('');
    setNumero2('');
    setResultado('');
    setMError('');
  }
  const sumar = () => {
    const n1 = parseFloat(numero_1);
    const n2 = parseFloat(numero_2);
    setResultado (n1 + n2)
  };

  const restar = () => {
    const n1 = parseFloat(numero_1);
    const n2 = parseFloat(numero_2);
    setResultado (n1 - n2)
  };

  const multiplicar = () => {
    const n1 = parseFloat(numero_1);
    const n2 = parseFloat(numero_2);
    setResultado (n1 * n2)
  };

  const dividir = () => {
    if(numero_2 == 0){
      setMError("⛔ Operación no definida. Para realizar la división, el divisor debe ser un valor diferente a cero.")     
      return
    }
    const n1 = parseFloat(numero_1);
    const n2 = parseFloat(numero_2);
    setResultado (n1 / n2)
  };

  return (
    <div className="card">
      <div className="card-body">
        <div className="titulo">
          <h1>Calculadora Básica</h1>
        </div>

        <div>
          <div class="input-group flex-nowrap mt-3">
            <span class="input-group-text " id="addon-wrapping">
              Numero 1
            </span>
            <input
              type="text"
              id="primer_numero"
              class="form-control"
              placeholder="Ingrese el primer numero"
              value={numero_1}
              onChange={(e) => setNumero1(e.target.value)}
              aria-label="Numero 1"
              aria-describedby="addon-wrapping"
            />
          </div>
          <div class="input-group mt-3 flex-nowrap">
            <span class="input-group-text" id="addon-wrapping">
              Numero 2
            </span>
            <input
              type="text"
              id="segundo_numero"
              class="form-control"
              placeholder="Ingrese el segundo numero"
              value={numero_2}
              onChange={(e) => setNumero2(e.target.value)}
              aria-label="Numero 2"
              aria-describedby="addon-wrapping"
            />
          </div>
        </div>

        <div>
          <button type="button" class="btn btn-primary m-3" onClick={sumar}>
            +
          </button>
          <button type="button" class="btn btn-primary m-3" onClick={restar}>
            -
          </button>
          <button type="button" class="btn btn-primary m-3" onClick={multiplicar}>
            x
          </button>
          <button type="button" class="btn btn-primary m-3" onClick={dividir}>
            ÷
          </button>
        </div>
        <div>
          <button type="button" class="btn btn-danger" onClick={limpiar}>
            limpiar
          </button>
        </div>
      </div>
      <h3>resultado:</h3>
      <h3 id="resultado">{resultado}</h3>
      {}
      <h3 id="error">{mError}</h3>
    </div>
  );
}

export default Calculadora;
