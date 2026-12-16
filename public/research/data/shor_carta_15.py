"""
Ataque cuántico a la carta número 15.

Uso (en este orden):
  python shor_carta_15.py            ensayo en tu portátil, sin gastar minutos de IBM
  python shor_carta_15.py --guardar  guarda tu clave de IBM en este ordenador (una vez)
  python shor_carta_15.py --real     ataque en un ordenador cuántico de IBM

  python shor_carta_15.py --recuperar ID   vuelve a leer un ataque ya enviado

Basado en el tutorial de Shor de IBM:
https://quantum.cloud.ibm.com/docs/en/tutorials/shors-algorithm
"""
import sys
from datetime import datetime
from fractions import Fraction
from getpass import getpass
from math import gcd, pi

from qiskit import QuantumCircuit, transpile

CARTA = 15      # el número que atacamos
BASE = 2        # el número que multiplicamos una y otra vez
REGLA = 8       # qubits que miden el ritmo (más qubits = regla más fina)
MEMORIA = 4     # qubits que guardan un número del 0 al 15
DISPAROS = 1024 # cuántas veces repetimos el experimento


def crear_circuito():
    """
    La idea: 1, 2, 4, 8, 1, 2, 4, 8...
    Eso sale al multiplicar por 2 y quedarte con el resto de dividir entre 15.
    Se repite cada 4 pasos. Ese 4 es el "ritmo", y con él se sacan los factores.
    """
    qc = QuantumCircuit(REGLA + MEMORIA, REGLA)
    m = list(range(REGLA, REGLA + MEMORIA))

    # 1. Monedas girando: la regla prueba todos los pasos a la vez.
    qc.h(range(REGLA))

    # 2. La memoria empieza valiendo 1.
    qc.x(m[0])

    # 3. Multiplicar por 2 (resto de 15) es girar los 4 bits una posición.
    #    LA TRAMPA: este atajo está hecho a mano y solo vale para el 15.
    qc.cswap(0, m[2], m[3])
    qc.cswap(0, m[1], m[2])
    qc.cswap(0, m[0], m[1])

    #    Multiplicar por 4 es girarlos dos posiciones.
    qc.cswap(1, m[0], m[2])
    qc.cswap(1, m[1], m[3])

    #    Multiplicar por 16 deja el mismo resto que por 1: no hay que hacer nada más.

    # 4. Transformada de Fourier inversa: convierte el ritmo en picos que se ven.
    for i in range(REGLA // 2):
        qc.swap(i, REGLA - 1 - i)
    for j in range(REGLA):
        for k in range(j):
            qc.cp(-pi / 2 ** (j - k), k, j)
        qc.h(j)

    # 5. Mirar. Las monedas caen.
    qc.measure(range(REGLA), range(REGLA))
    return qc


def leer_ritmo(medida):
    """De una medida al ritmo, y del ritmo a los factores. Esto ya es cálculo normal."""
    ritmo = Fraction(medida, 2 ** REGLA).limit_denominator(CARTA).denominator
    if ritmo % 2 or pow(BASE, ritmo, CARTA) != 1:
        return None                                  # esta medida no sirve
    mitad = BASE ** (ritmo // 2)
    a, b = gcd(mitad - 1, CARTA), gcd(mitad + 1, CARTA)
    return (ritmo, a, b) if 1 < a < CARTA and a * b == CARTA else None


def informe(cuentas, maquina):
    total = sum(cuentas.values())
    orden = sorted(cuentas.items(), key=lambda x: -x[1])
    picos = [0, 64, 128, 192]                        # donde debe salir señal
    senal = sum(cuentas.get(format(p, f"0{REGLA}b"), 0) for p in picos) / total
    azar = len(picos) / 2 ** REGLA

    lineas = [
        "",
        f"ATAQUE A LA CARTA {CARTA}",
        f"Máquina: {maquina}",
        f"Fecha:   {datetime.now():%d/%m/%Y %H:%M}",
        "",
        "Lo que más ha salido (esperado: 0, 64, 128 y 192):",
    ]
    for bits, n in orden[:6]:
        lineas.append(f"  {int(bits, 2):>3}  {'#' * round(40 * n / orden[0][1])} {n}")
    lineas += ["", f"En los picos esperados: {senal:.1%}  (al azar sería {azar:.1%})"]

    # Solo valen las 4 medidas más repetidas. Si buscáramos entre todas,
    # alguna acertaría de chiripa aunque la máquina solo diera ruido.
    resultado = next((r for b, _ in orden[:4] if (r := leer_ritmo(int(b, 2)))), None)
    if resultado and senal > 3 * azar:
        ritmo, a, b = resultado
        lineas += [f"Ritmo encontrado: {ritmo}", f"{CARTA} = {a} x {b}"]
    else:
        lineas += ["Demasiado ruido: esta vez el ordenador cuántico ha fallado."]
    lineas += ["Daño a la carta: 0", ""]

    texto = "\n".join(lineas)
    print(texto)
    nombre = f"resultado_{datetime.now():%Y%m%d_%H%M%S}.txt"
    with open(nombre, "w", encoding="utf-8") as f:
        f.write(texto + f"\nCuentas completas: {cuentas}\n")
    print(f"Guardado en {nombre}")


def ensayo():
    from qiskit.primitives import StatevectorSampler
    r = StatevectorSampler().run([crear_circuito()], shots=DISPAROS).result()
    informe(r[0].data.c.get_counts(), "simulador en mi portátil (sin ruido)")


def guardar():
    from qiskit_ibm_runtime import QiskitRuntimeService
    clave = getpass("Pega tu API key de IBM (no se verá al pegar) y pulsa Enter: ").strip()
    QiskitRuntimeService.save_account(
        channel="ibm_quantum_platform", token=clave,
        plans_preference=["open"],                   # solo el plan gratuito
        overwrite=True, set_as_default=True,
    )
    print("Clave guardada en este ordenador.")


def real():
    from qiskit_ibm_runtime import QiskitRuntimeService, SamplerV2
    servicio = QiskitRuntimeService()
    maquina = servicio.least_busy(
        operational=True, simulator=False, min_num_qubits=REGLA + MEMORIA
    )
    print(f"Máquina elegida: {maquina.name}. Traduciendo el circuito...")

    # Cada máquina tiene sus cables. Probamos 20 traducciones y usamos la más corta.
    opciones = transpile([crear_circuito()] * 20, maquina, optimization_level=3)
    circuito = min(opciones, key=lambda c: c.num_nonlocal_gates())
    print(f"Puertas de dos qubits: {circuito.num_nonlocal_gates()}")

    sampler = SamplerV2(mode=maquina)
    sampler.options.max_execution_time = 60          # tope de seguridad, en segundos
    trabajo = sampler.run([circuito], shots=DISPAROS)
    print(f"Enviado. ID: {trabajo.job_id()}  (apúntalo)")
    print("En cola. Puede tardar. Si cierras, usa --recuperar con ese ID.")
    informe(trabajo.result()[0].data.c.get_counts(), maquina.name)


def recuperar(id_trabajo):
    from qiskit_ibm_runtime import QiskitRuntimeService
    trabajo = QiskitRuntimeService().job(id_trabajo)
    print(f"Estado: {trabajo.status()}")
    informe(trabajo.result()[0].data.c.get_counts(), trabajo.backend().name)


if __name__ == "__main__":
    args = sys.argv[1:]
    if not args:
        ensayo()
    elif args == ["--guardar"]:
        guardar()
    elif args == ["--real"]:
        real()
    elif len(args) == 2 and args[0] == "--recuperar":
        recuperar(args[1])
    else:
        print(__doc__)
