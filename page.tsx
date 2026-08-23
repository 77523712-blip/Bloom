"use client";

import { useEffect, useState } from "react";

type Theme = "verde" | "azul" | "lila" | "rosa";

type Meal = {
  id: number;
  fecha: string;
  hora: string;
  tipo: string;
  descripcion: string;
  foto?: string;
};

type BloomData = {
  perfilCompletado: boolean;
  nombre: string;
  edad: string;
  genero: string;
  estatura: string;
  pesoInicial: string;
  fechaInicio: string;

  pesos: Record<string, number>;
  ejercicio: Record<string, boolean>;
  alimentacion: Record<string, boolean>;
  fotos: string[];
  comidas: Meal[];

  nombreMascota: string;
  tema: Theme;
  modo: "claro" | "oscuro";
};

const inicial: BloomData = {
  perfilCompletado: false,

  nombre: "",
  edad: "",
  genero: "",
  estatura: "",
  pesoInicial: "",
  fechaInicio: "",

  pesos: {},
  ejercicio: {},
  alimentacion: {},
  fotos: [],
  comidas: [],

  nombreMascota: "Bloomy",
  tema: "verde",
  modo: "claro",
};

const colores = {
  verde: ["#79cfc1", "#3c8f87", "#dff6f1", "#a9ddea"],
  azul: ["#79b9cf", "#39788c", "#e0f3f8", "#9edbea"],
  lila: ["#a99bd8", "#695b9b", "#eeeafb", "#c7bceb"],
  rosa: ["#dfa5b7", "#a76178", "#fbe9ef", "#edc1ce"],
};

function fechaLocal() {
  const d = new Date();

  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(
    2,
    "0"
  )}-${String(d.getDate()).padStart(2, "0")}`;
}

function fechaTexto(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(
    2,
    "0"
  )}-${String(d.getDate()).padStart(2, "0")}`;
}

export default function Home() {
  const [datos, setDatos] = useState<BloomData>(inicial);
  const [cargando, setCargando] = useState(true);

  const [pantalla, setPantalla] = useState<
    "bienvenida" | "registro" | "principal"
  >("bienvenida");

  const [tab, setTab] = useState("inicio");

  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState("");
  const [genero, setGenero] = useState("");
  const [estatura, setEstatura] = useState("");
  const [pesoInicial, setPesoInicial] = useState("");
  const [fechaInicio, setFechaInicio] = useState(fechaLocal());

  const [mes, setMes] = useState(
    new Date(new Date().getFullYear(), new Date().getMonth(), 1)
  );

  const [fechaPeso, setFechaPeso] = useState(fechaLocal());
  const [pesoDia, setPesoDia] = useState("");

  const [tipoComida, setTipoComida] = useState("Desayuno");
  const [horaComida, setHoraComida] = useState("");
  const [fechaComida, setFechaComida] = useState(fechaLocal());
  const [descripcionComida, setDescripcionComida] = useState("");
  const [fotoComida, setFotoComida] = useState("");

  const [nivel, setNivel] = useState("facil");
  const [checks, setChecks] = useState<Record<string, boolean>>({});

  const [nombreMascota, setNombreMascota] = useState("Bloomy");

  useEffect(() => {
    try {
      const guardado = localStorage.getItem("bloomDatos");

      if (guardado) {
        const datosGuardados = JSON.parse(guardado);

        const datosCompletos: BloomData = {
          ...inicial,
          ...datosGuardados,
          pesos: datosGuardados.pesos || {},
          ejercicio: datosGuardados.ejercicio || {},
          alimentacion: datosGuardados.alimentacion || {},
          fotos: datosGuardados.fotos || [],
          comidas: datosGuardados.comidas || [],
        };

        setDatos(datosCompletos);

        setNombre(datosCompletos.nombre);
        setEdad(datosCompletos.edad);
        setGenero(datosCompletos.genero);
        setEstatura(datosCompletos.estatura);
        setPesoInicial(datosCompletos.pesoInicial);
        setFechaInicio(
          datosCompletos.fechaInicio || fechaLocal()
        );
        setNombreMascota(
          datosCompletos.nombreMascota || "Bloomy"
        );

        if (datosCompletos.perfilCompletado) {
          setPantalla("principal");
        } else {
          setPantalla("registro");
        }
      }
    } catch (error) {
      console.error("Error cargando BLOOM:", error);
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    if (!cargando) {
      localStorage.setItem(
        "bloomDatos",
        JSON.stringify(datos)
      );
    }
  }, [datos, cargando]);

  const [verde, oscuro, claro, celeste] =
    colores[datos.tema];

  const css = `
    :root{
      --verde:${verde};
      --verde-oscuro:${oscuro};
      --verde-claro:${claro};
      --celeste:${celeste};

      --fondo:${
        datos.modo === "oscuro"
          ? "#172625"
          : "#f3fbfa"
      };

      --card:${
        datos.modo === "oscuro"
          ? "#223332"
          : "#ffffff"
      };

      --texto:${
        datos.modo === "oscuro"
          ? "#e7f8f5"
          : "#315c5b"
      };

      --suave:${
        datos.modo === "oscuro"
          ? "#b5cfcb"
          : "#71918f"
      };

      --borde:${
        datos.modo === "oscuro"
          ? "#3c5b58"
          : "#ccebe7"
      };

      --input:${
        datos.modo === "oscuro"
          ? "#1b2c2b"
          : "#fbffff"
      };
    }

    *{
      box-sizing:border-box;
    }

    body{
      margin:0;
      font-family:"DM Sans",Arial,sans-serif;
      background:var(--fondo);
      color:var(--texto);
    }

    button,
    input,
    select,
    textarea{
      font:inherit;
    }

    .bienvenida{
      min-height:100vh;
      background:var(--fondo);
      display:flex;
      flex-direction:column;
      justify-content:center;
      align-items:center;
      text-align:center;
      padding:30px;
    }

    .logo{
      width:125px;
      height:125px;
      border-radius:38% 62% 55% 45%;
      background:linear-gradient(
        145deg,
        var(--verde),
        var(--celeste)
      );
      display:flex;
      align-items:center;
      justify-content:center;
      box-shadow:
        0 18px 40px rgba(69,160,153,.22);
      transform:rotate(-5deg);
      margin-bottom:25px;
    }

    .logo span{
      font-size:55px;
      color:white;
    }

    .titulo{
      font-family:Montserrat,Arial,sans-serif;
      font-size:clamp(3.5rem,9vw,6.5rem);
      letter-spacing:14px;
      color:var(--verde-oscuro);
      font-weight:800;
      margin:0 0 15px;
    }

    .subtitulo{
      max-width:550px;
      color:var(--suave);
      line-height:1.7;
      margin-bottom:30px;
    }

    .principal{
      border:0;
      padding:15px 40px;
      border-radius:50px;
      background:
        linear-gradient(
          135deg,
          var(--verde),
          var(--celeste)
        );
      color:white;
      font-weight:700;
      cursor:pointer;
    }

    .registro{
      min-height:100vh;
      background:var(--fondo);
      display:flex;
      align-items:center;
      padding:30px 20px;
    }

    .registro-box{
      width:100%;
      max-width:650px;
      margin:auto;
      background:var(--card);
      border:1px solid var(--borde);
      border-radius:32px;
      padding:40px;
      box-shadow:
        0 12px 35px rgba(59,137,130,.12);
    }

    h1,
    h2,
    h3{
      font-family:Montserrat,Arial,sans-serif;
      color:var(--verde-oscuro);
    }

    label{
      display:block;
      font-weight:500;
      margin-top:10px;
    }

    input,
    select,
    textarea{
      width:100%;
      padding:13px 15px;
      margin:7px 0 15px;
      border:1.5px solid var(--borde);
      border-radius:13px;
      background:var(--input);
      color:var(--texto);
      outline:none;
    }

    input:focus,
    select:focus,
    textarea:focus{
      border-color:var(--verde);
    }

    textarea{
      min-height:110px;
      resize:vertical;
    }

    .app{
      min-height:100vh;
      background:var(--fondo);
    }

    .tabs{
      position:sticky;
      top:0;
      z-index:20;
      display:flex;
      justify-content:center;
      gap:8px;
      padding:14px 20px;
      background:var(--card);
      border-bottom:1px solid var(--borde);
      overflow-x:auto;
    }

    .tabs button{
      border:0;
      padding:11px 19px;
      border-radius:15px;
      background:transparent;
      color:var(--suave);
      font-weight:600;
      cursor:pointer;
      white-space:nowrap;
    }

    .tabs button:hover,
    .tabs button.activa{
      background:var(--verde-claro);
      color:var(--verde-oscuro);
    }

    .contenido{
      max-width:1050px;
      margin:auto;
    }

    section{
      padding:45px 25px 70px;
    }

    .card{
      background:var(--card);
      border:1px solid var(--borde);
      border-radius:24px;
      padding:27px;
      margin:18px 0;
      box-shadow:
        0 12px 35px rgba(59,137,130,.12);
    }

    .btn{
      border:0;
      border-radius:13px;
      padding:10px 17px;
      background:var(--verde);
      color:white;
      cursor:pointer;
      font-weight:600;
    }

    .btn:hover{
      background:var(--verde-oscuro);
    }

    .galeria{
      display:grid;
      grid-template-columns:
        repeat(auto-fill,minmax(170px,1fr));
      gap:15px;
      margin-top:20px;
    }

    .foto{
      width:100%;
      height:190px;
      object-fit:cover;
      border-radius:18px;
    }

    .selector{
      display:flex;
      justify-content:space-between;
      align-items:center;
      gap:10px;
    }

    .dias-semana,
    .calendario{
      display:grid;
      grid-template-columns:
        repeat(7,1fr);
      gap:8px;
    }

    .dias-semana{
      text-align:center;
      font-weight:700;
      color:var(--verde-oscuro);
      margin-top:20px;
    }

    .calendario{
      margin-top:8px;
    }

    .dia{
      min-height:90px;
      padding:8px;
      border-radius:15px;
      background:var(--verde-claro);
      border:1px solid var(--borde);
      text-align:center;
    }

    .hoy{
      border:2px solid var(--verde);
    }

    .dia button{
      display:block;
      width:100%;
      padding:6px;
      font-size:11px;
      margin-top:5px;
      border:0;
      border-radius:10px;
      background:var(--card);
      color:var(--texto);
      cursor:pointer;
    }

    .dia .activo{
      background:var(--verde);
      color:white;
    }

    .dia .comida-activa{
      background:var(--celeste);
    }

    .historial{
      padding:13px 4px;
      border-bottom:1px solid var(--borde);
      color:var(--suave);
    }

    .comida{
      background:var(--verde-claro);
      border:1px solid var(--borde);
      border-radius:18px;
      padding:20px;
      margin:13px 0;
    }

    .comida img{
      max-width:250px;
      max-height:200px;
      border-radius:15px;
      margin-top:10px;
    }

    .suave{
      color:var(--suave);
    }

    .resumen{
      display:grid;
      grid-template-columns:
        repeat(auto-fit,minmax(120px,1fr));
      gap:12px;
    }

    .resumen-item{
      background:var(--verde-claro);
      padding:17px;
      border-radius:17px;
      text-align:center;
      border:1px solid var(--borde);
    }

    .resumen-item strong{
      color:var(--verde-oscuro);
    }

    .check{
      display:block;
      margin:15px 0;
    }

    .check input{
      width:auto;
      margin-right:10px;
    }

    .mascota-box{
      text-align:center;
      background:var(--verde-claro);
    }

    .mascota{
      font-size:90px;
      margin:15px;
    }

    .temas{
      display:grid;
      grid-template-columns:
        repeat(auto-fit,minmax(130px,1fr));
      gap:12px;
    }

    .tema{
      padding:15px!important;
      border:2px solid var(--borde)!important;
      background:var(--card)!important;
      color:var(--texto)!important;
      cursor:pointer;
      border-radius:16px;
    }

    .tema.seleccionado{
      border-color:var(--verde)!important;
    }

    .muestra{
      width:45px;
      height:45px;
      border-radius:50%;
      margin:0 auto 8px;
    }

    .eliminar{
      background:#c98585!important;
    }

    canvas{
      width:100%;
      height:300px;
      border:1px solid var(--borde);
      border-radius:18px;
      background:var(--card);
    }

    @media(max-width:750px){
      .contenido section{
        padding:30px 15px 50px;
      }

      .card{
        padding:20px;
      }

      .registro-box{
        padding:25px;
      }

      .titulo{
        font-size:3.2rem;
        letter-spacing:8px;
      }

      .dias-semana,
      .calendario{
        gap:4px;
      }

      .dia{
        min-height:65px;
        font-size:12px;
      }

      .dia button{
        font-size:9px;
        padding:4px;
      }
    }
  `;

  function guardarPerfil() {
    if (!nombre.trim()) {
      alert("Escribe tu nombre o apodo.");
      return;
    }

    const perfil: BloomData = {
      ...datos,

      perfilCompletado: true,

      nombre: nombre.trim(),
      edad,
      genero,
      estatura,
      pesoInicial,
      fechaInicio,
    };

    if (
      pesoInicial &&
      Number(pesoInicial) > 0 &&
      fechaInicio
    ) {
      perfil.pesos = {
        ...datos.pesos,
        [fechaInicio]: Number(pesoInicial),
      };
    }

    setDatos(perfil);

    localStorage.setItem(
      "bloomDatos",
      JSON.stringify(perfil)
    );

    setPantalla("principal");
    setTab("inicio");
  }

  function guardarPeso() {
    if (!fechaPeso || !pesoDia) {
      alert("Completa los datos.");
      return;
    }

    const numero = Number(pesoDia);

    if (numero <= 0) {
      alert("Ingresa un valor válido.");
      return;
    }

    setDatos((d) => ({
      ...d,
      pesos: {
        ...d.pesos,
        [fechaPeso]: numero,
      },
    }));

    setPesoDia("");
    alert("Registro guardado.");
  }

  function guardarComida() {
    if (
      !fechaComida ||
      !horaComida ||
      !descripcionComida.trim()
    ) {
      alert("Completa los datos.");
      return;
    }

    const comida: Meal = {
      id: Date.now(),
      fecha: fechaComida,
      hora: horaComida,
      tipo: tipoComida,
      descripcion:
        descripcionComida.trim(),
      foto: fotoComida,
    };

    setDatos((d) => ({
      ...d,

      comidas: [
        ...d.comidas,
        comida,
      ],

      alimentacion: {
        ...d.alimentacion,
        [fechaComida]: true,
      },
    }));

    setHoraComida("");
    setDescripcionComida("");
    setFotoComida("");

    alert("Comida guardada.");
  }

  function eliminarComida(id: number) {
    setDatos((d) => {
      const comida =
        d.comidas.find(
          (c) => c.id === id
        );

      const nuevasComidas =
        d.comidas.filter(
          (c) => c.id !== id
        );

      const alimentacion = {
        ...d.alimentacion,
      };

      if (
        comida &&
        !nuevasComidas.some(
          (c) =>
            c.fecha === comida.fecha
        )
      ) {
        delete alimentacion[
          comida.fecha
        ];
      }

      return {
        ...d,
        comidas: nuevasComidas,
        alimentacion,
      };
    });
  }

  function cargarImagen(
    archivo: File | undefined,
    callback: (resultado: string) => void
  ) {
    if (!archivo) return;

    const lector = new FileReader();

    lector.onload = (e) => {
      if (
        typeof e.target?.result ===
        "string"
      ) {
        callback(
          e.target.result
        );
      }
    };

    lector.readAsDataURL(archivo);
  }

  function guardarEjercicio() {
    const hecho =
      Object.values(checks).some(
        Boolean
      );

    setDatos((d) => ({
      ...d,

      ejercicio: {
        ...d.ejercicio,
        [fechaLocal()]: hecho,
      },
    }));

    alert(
      hecho
        ? "Registro guardado."
        : "No marcaste ninguna actividad."
    );
  }

  function marcar(
    tipo:
      | "ejercicio"
      | "alimentacion",
    fecha: string
  ) {
    setDatos((d) => ({
      ...d,

      [tipo]: {
        ...d[tipo],
        [fecha]:
          !d[tipo][fecha],
      },
    }));
  }

  function racha(
    tipo:
      | "ejercicio"
      | "alimentacion"
  ) {
    let total = 0;
    const d = new Date();

    while (
      datos[tipo][
        fechaTexto(d)
      ]
    ) {
      total++;

      d.setDate(
        d.getDate() - 1
      );
    }

    return total;
  }

  const rachaEjercicio =
    racha("ejercicio");

  const rachaAlimentacion =
    racha("alimentacion");

  let rachaTotal = 0;
  const dTotal = new Date();

  while (
    datos.ejercicio[
      fechaTexto(dTotal)
    ] &&
    datos.alimentacion[
      fechaTexto(dTotal)
    ]
  ) {
    rachaTotal++;

    dTotal.setDate(
      dTotal.getDate() - 1
    );
  }

  let mascota = "🐟";
  let mensaje =
    "Empieza tu racha para verla crecer.";

  if (rachaEjercicio >= 3) {
    mascota = "🐠";
    mensaje =
      "Tu mascota está creciendo.";
  }

  if (rachaEjercicio >= 7) {
    mascota = "🐬";
    mensaje =
      "¡Tu mascota está súper feliz!";
  }

  if (rachaEjercicio >= 14) {
    mascota = "🦄";
    mensaje =
      "Tu racha está increíble.";
  }

  if (rachaEjercicio >= 30) {
    mascota = "🐉";
    mensaje =
      "Nivel legendario desbloqueado.";
  }

  const dias: (Date | null)[] = [];

  const año =
    mes.getFullYear();

  const numeroMes =
    mes.getMonth();

  let espacios =
    new Date(
      año,
      numeroMes,
      1
    ).getDay() - 1;

  if (espacios < 0) {
    espacios = 6;
  }

  for (
    let i = 0;
    i < espacios;
    i++
  ) {
    dias.push(null);
  }

  const cantidad =
    new Date(
      año,
      numeroMes + 1,
      0
    ).getDate();

  for (
    let i = 1;
    i <= cantidad;
    i++
  ) {
    dias.push(
      new Date(
        año,
        numeroMes,
        i
      )
    );
  }

  const comidasOrdenadas =
    [...datos.comidas].sort(
      (a, b) =>
        (
          b.fecha +
          b.hora
        ).localeCompare(
          a.fecha +
          a.hora
        )
    );

  const comidasHoy =
    datos.comidas.filter(
      (c) =>
        c.fecha ===
        fechaLocal()
    );

  const tipos = [
    "Desayuno",
    "Almuerzo",
    "Cena",
    "Snack",
    "Complemento",
    "Bebida",
    "Vitaminas",
    "Otro",
  ];

  if (cargando) {
    return (
      <>
        <style>{css}</style>

        <main className="bienvenida">
          <div className="logo">
            <span>◒</span>
          </div>

          <h1 className="titulo">
            BLOOM
          </h1>

          <p className="subtitulo">
            Cargando...
          </p>
        </main>
      </>
    );
  }

  /*
    PRIMERA PANTALLA
    ----------------
    Solo aparece antes de crear el perfil.
  */

  if (pantalla === "bienvenida") {
    return (
      <>
        <style>{css}</style>

        <main className="bienvenida">
          <div className="logo">
            <span>◒</span>
          </div>

          <h1 className="titulo">
            BLOOM
          </h1>

          <p className="subtitulo">
            Tu espacio personal para
            organizar tus actividades,
            registrar tu progreso y
            cuidar de ti.
          </p>

          <button
            className="principal"
            onClick={() =>
              setPantalla(
                "registro"
              )
            }
          >
            Comenzar
          </button>
        </main>
      </>
    );
  }

  /*
    FORMULARIO INICIAL
    ------------------
    AQUÍ SE PONEN LOS DATOS
    ANTES DE VER LA APP.
  */

  if (pantalla === "registro") {
    return (
      <>
        <style>{css}</style>

        <main className="registro">
          <div className="registro-box">
            <h1>
              Vamos a conocerte
            </h1>

            <p className="suave">
              Completa estos datos
              antes de entrar a BLOOM.
            </p>

            <h2>
              Información personal
            </h2>

            <label>
              Nombre o apodo:
            </label>

            <input
              value={nombre}
              onChange={(e) =>
                setNombre(
                  e.target.value
                )
              }
              placeholder="¿Cómo quieres que te llamemos?"
            />

            <label>
              Edad:
            </label>

            <input
              type="number"
              value={edad}
              onChange={(e) =>
                setEdad(
                  e.target.value
                )
              }
            />

            <label>
              Género:
            </label>

            <select
              value={genero}
              onChange={(e) =>
                setGenero(
                  e.target.value
                )
              }
            >
              <option value="">
                Selecciona una opción
              </option>

              <option value="femenino">
                Femenino
              </option>

              <option value="masculino">
                Masculino
              </option>

              <option value="otro">
                Otro
              </option>

              <option value="prefiero">
                Prefiero no decirlo
              </option>
            </select>

            <label>
              Estatura (cm):
            </label>

            <input
              type="number"
              value={estatura}
              onChange={(e) =>
                setEstatura(
                  e.target.value
                )
              }
            />

            <label>
              Peso actual (kg):
            </label>

            <input
              type="number"
              step="0.1"
              value={pesoInicial}
              onChange={(e) =>
                setPesoInicial(
                  e.target.value
                )
              }
            />

            <label>
              Fecha de inicio:
            </label>

            <input
              type="date"
              value={fechaInicio}
              onChange={(e) =>
                setFechaInicio(
                  e.target.value
                )
              }
            />

            <button
              className="btn"
              onClick={
                guardarPerfil
              }
            >
              Guardar y entrar a BLOOM
            </button>
          </div>
        </main>
      </>
    );
  }

  /*
    APP PRINCIPAL
    -------------
    SOLO SE VE DESPUÉS
    DE GUARDAR LOS DATOS.
  */

  return (
    <>
      <style>{css}</style>

      <main className="app">
        <nav className="tabs">
          {[
            ["inicio", "Inicio"],
            ["progreso", "Progreso"],
            [
              "alimentacion",
              "Alimentación",
            ],
            [
              "ejercicio",
              "Ejercicio",
            ],
            ["racha", "Racha"],
            ["perfil", "Perfil"],
          ].map(
            ([id, texto]) => (
              <button
                key={id}
                className={
                  tab === id
                    ? "activa"
                    : ""
                }
                onClick={() =>
                  setTab(id)
                }
              >
                {texto}
              </button>
            )
          )}
        </nav>

        <div className="contenido">

          {tab === "inicio" && (
            <section>
              <h1>
                ¡Hola,{" "}
                <span>
                  {datos.nombre}
                </span>
                !
              </h1>

              <div className="card">
                <h2>
                  BLOOM
                </h2>

                <p className="suave">
                  Este es tu espacio
                  personal.
                </p>

                <div className="resumen">
                  <div className="resumen-item">
                    <strong>
                      Ejercicio
                    </strong>

                    <p>
                      {
                        rachaEjercicio
                      }{" "}
                      días
                    </p>
                  </div>

                  <div className="resumen-item">
                    <strong>
                      Alimentación
                    </strong>

                    <p>
                      {
                        rachaAlimentacion
                      }{" "}
                      días
                    </p>
                  </div>

                  <div className="resumen-item">
                    <strong>
                      Racha completa
                    </strong>

                    <p>
                      {rachaTotal}{" "}
                      días
                    </p>
                  </div>
                </div>
              </div>

              <div className="card">
                <h2>
                  Mis fotos de
                  inspiración
                </h2>

                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => {
                    Array.from(
                      e.target.files ||
                        []
                    ).forEach(
                      (file) => {
                        cargarImagen(
                          file,
                          (foto) => {
                            setDatos(
                              (d) => ({
                                ...d,
                                fotos: [
                                  ...d.fotos,
                                  foto,
                                ],
                              })
                            );
                          }
                        );
                      }
                    );
                  }}
                />

                <div className="galeria">
                  {datos.fotos.map(
                    (foto, i) => (
                      <div key={i}>
                        <img
                          src={foto}
                          className="foto"
                          alt="Inspiración"
                        />

                        <button
                          className="btn eliminar"
                          style={{
                            width:
                              "100%",
                            marginTop: 7,
                          }}
                          onClick={() =>
                            setDatos(
                              (d) => ({
                                ...d,
                                fotos:
                                  d.fotos.filter(
                                    (
                                      _,
                                      index
                                    ) =>
                                      index !==
                                      i
                                  ),
                              })
                            )
                          }
                        >
                          Eliminar
                        </button>
                      </div>
                    )
                  )}
                </div>
              </div>
            </section>
          )}

          {tab === "progreso" && (
            <section>
              <h2>
                Mi progreso
              </h2>

              <div className="card">
                <h3>
                  Calendario
                </h3>

                <p className="suave">
                  Marca tus actividades
                  por separado.
                </p>

                <div className="selector">
                  <button
                    className="btn"
                    onClick={() =>
                      setMes(
                        new Date(
                          año,
                          numeroMes -
                            1,
                          1
                        )
                      )
                    }
                  >
                    ←
                  </button>

                  <h3>
                    {mes.toLocaleDateString(
                      "es-ES",
                      {
                        month:
                          "long",
                        year:
                          "numeric",
                      }
                    )}
                  </h3>

                  <button
                    className="btn"
                    onClick={() =>
                      setMes(
                        new Date(
                          año,
                          numeroMes +
                            1,
                          1
                        )
                      )
                    }
                  >
                    →
                  </button>
                </div>

                <div className="dias-semana">
                  <span>
                    L
                  </span>
                  <span>
                    M
                  </span>
                  <span>
                    M
                  </span>
                  <span>
                    J
                  </span>
                  <span>
                    V
                  </span>
                  <span>
                    S
                  </span>
                  <span>
                    D
                  </span>
                </div>

                <div className="calendario">
                  {dias.map(
                    (dia, i) => {
                      if (!dia) {
                        return (
                          <div
                            key={i}
                          />
                        );
                      }

                      const f =
                        fechaTexto(
                          dia
                        );

                      const ex =
                        !!datos
                          .ejercicio[
                          f
                        ];

                      const co =
                        !!datos
                          .alimentacion[
                          f
                        ];

                      return (
                        <div
                          key={f}
                          className={`dia ${
                            f ===
                            fechaLocal()
                              ? "hoy"
                              : ""
                          }`}
                        >
                          <strong>
                            {dia.getDate()}
                          </strong>

                          <button
                            className={
                              ex
                                ? "activo"
                                : ""
                            }
                            onClick={() =>
                              marcar(
                                "ejercicio",
                                f
                              )
                            }
                          >
                            Ejercicio{" "}
                            {ex
                              ? "✓"
                              : "○"}
                          </button>

                          <button
                            className={
                              co
                                ? "activo comida-activa"
                                : ""
                            }
                            onClick={() =>
                              marcar(
                                "alimentacion",
                                f
                              )
                            }
                          >
                            Comida{" "}
                            {co
                              ? "✓"
                              : "○"}
                          </button>
                        </div>
                      );
                    }
                  )}
                </div>
              </div>

              <div className="card">
                <h3>
                  Registrar peso
                </h3>

                <label>
                  Fecha:
                </label>

                <input
                  type="date"
                  value={fechaPeso}
                  onChange={(e) =>
                    setFechaPeso(
                      e.target.value
                    )
                  }
                />

                <label>
                  Peso:
                </label>

                <input
                  type="number"
                  step="0.1"
                  value={pesoDia}
                  onChange={(e) =>
                    setPesoDia(
                      e.target.value
                    )
                  }
                />

                <button
                  className="btn"
                  onClick={
                    guardarPeso
                  }
                >
                  Guardar registro
                </button>

                <div>
                  {Object.keys(
                    datos.pesos
                  )
                    .sort()
                    .reverse()
                    .map(
                      (f) => (
                        <div
                          className="historial"
                          key={f}
                        >
                          {f} —{" "}
                          {
                            datos
                              .pesos[
                              f
                            ]
                          }{" "}
                          kg
                        </div>
                      )
                    )}
                </div>
              </div>

              <div className="card">
                <h3>
                  Evolución de
                  registros
                </h3>

                <canvas />

                <p className="suave">
                  Registros guardados:{" "}
                  {
                    Object.keys(
                      datos.pesos
                    ).length
                  }
                </p>
              </div>
            </section>
          )}

          {tab === "alimentacion" && (
            <section>
              <h2>
                Alimentación
              </h2>

              <div className="card">
                <h3>
                  Registrar comida
                </h3>

                <label>
                  Tipo:
                </label>

                <select
                  value={
                    tipoComida
                  }
                  onChange={(e) =>
                    setTipoComida(
                      e.target.value
                    )
                  }
                >
                  {tipos.map(
                    (tipo) => (
                      <option
                        key={tipo}
                      >
                        {tipo}
                      </option>
                    )
                  )}
                </select>

                <label>
                  Hora:
                </label>

                <input
                  type="time"
                  value={
                    horaComida
                  }
                  onChange={(e) =>
                    setHoraComida(
                      e.target.value
                    )
                  }
                />

                <label>
                  Fecha:
                </label>

                <input
                  type="date"
                  value={
                    fechaComida
                  }
                  onChange={(e) =>
                    setFechaComida(
                      e.target.value
                    )
                  }
                />

                <label>
                  ¿Qué comiste?
                </label>

                <textarea
                  value={
                    descripcionComida
                  }
                  onChange={(e) =>
                    setDescripcionComida(
                      e.target.value
                    )
                  }
                  placeholder="Escribe aquí..."
                />

                <label>
                  Foto:
                </label>

                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    cargarImagen(
                      e.target.files?.[0],
                      setFotoComida
                    )
                  }
                />

                <button
                  className="btn"
                  onClick={
                    guardarComida
                  }
                >
                  Guardar comida
                </button>
              </div>

              <div className="card">
                <h3>
                  Resumen de hoy
                </h3>

                <div className="resumen">
                  {tipos.map(
                    (tipo) => (
                      <div
                        className="resumen-item"
                        key={tipo}
                      >
                        <strong>
                          {tipo}
                        </strong>

                        <br />

                        {
                          comidasHoy.filter(
                            (c) =>
                              c.tipo ===
                              tipo
                          ).length
                        }
                      </div>
                    )
                  )}
                </div>
              </div>

              <div className="card">
                <h3>
                  Mis comidas
                </h3>

                {!comidasOrdenadas.length && (
                  <p className="suave">
                    Aún no has
                    registrado
                    comidas.
                  </p>
                )}

                {comidasOrdenadas.map(
                  (comida) => (
                    <div
                      className="comida"
                      key={
                        comida.id
                      }
                    >
                      <h3>
                        {
                          comida.tipo
                        }
                      </h3>

                      <p className="suave">
                        {
                          comida.fecha
                        }{" "}
                        ·{" "}
                        {
                          comida.hora
                        }
                      </p>

                      <p>
                        {
                          comida.descripcion
                        }
                      </p>

                      {comida.foto && (
                        <img
                          src={
                            comida.foto
                          }
                          alt="Comida"
                        />
                      )}

                      <br />

                      <button
                        className="btn eliminar"
                        onClick={() =>
                          eliminarComida(
                            comida.id
                          )
                        }
                      >
                        Eliminar
                      </button>
                    </div>
                  )
                )}
              </div>
            </section>
          )}

          {tab === "ejercicio" && (
            <section>
              <h2>
                Ejercicio
              </h2>

              <div className="card">
                <h3>
                  Nivel de dificultad
                </h3>

                <select
                  value={nivel}
                  onChange={(e) =>
                    setNivel(
                      e.target.value
                    )
                  }
                >
                  <option value="facil">
                    Fácil
                  </option>

                  <option value="intermedio">
                    Intermedio
                  </option>

                  <option value="avanzado">
                    Avanzado
                  </option>
                </select>
              </div>

              {[
                {
                  titulo:
                    "Preparación",
                  items: [
                    [
                      "estiramiento",
                      "Estiramientos",
                    ],
                    [
                      "movilidad",
                      "Movilidad articular",
                    ],
                  ],
                },

                {
                  titulo:
                    "Calentamiento / Cardio",
                  items: [
                    [
                      "calentamiento",
                      "Calentamiento",
                    ],
                    [
                      "cardio",
                      "Cardio",
                    ],
                  ],
                },

                {
                  titulo:
                    "Rutina principal",
                  items: [
                    [
                      "piernas",
                      "Piernas",
                    ],
                    [
                      "brazos",
                      "Brazos",
                    ],
                    [
                      "cintura",
                      "Core",
                    ],
                    [
                      "cuerpoCompleto",
                      "Cuerpo completo",
                    ],
                  ],
                },

                {
                  titulo:
                    "Actividad extra",
                  items: [
                    [
                      "caminar",
                      "Caminé",
                    ],
                    [
                      "escaleras",
                      "Subí escaleras",
                    ],
                    [
                      "cole",
                      "Caminé al colegio",
                    ],
                    [
                      "otraActividad",
                      "Otra actividad",
                    ],
                  ],
                },
              ].map(
                (grupo) => (
                  <div
                    className="card"
                    key={
                      grupo.titulo
                    }
                  >
                    <h3>
                      {
                        grupo.titulo
                      }
                    </h3>

                    {grupo.items.map(
                      ([id, texto]) => (
                        <label
                          className="check"
                          key={id}
                        >
                          <input
                            type="checkbox"
                            checked={
                              !!checks[
                                id
                              ]
                            }
                            onChange={() =>
                              setChecks(
                                (c) => ({
                                  ...c,
                                  [id]:
                                    !c[
                                      id
                                    ],
                                })
                              )
                            }
                          />

                          {texto}
                        </label>
                      )
                    )}
                  </div>
                )
              )}

              <div className="card">
                <button
                  className="btn"
                  onClick={
                    guardarEjercicio
                  }
                >
                  Guardar ejercicio
                  de hoy
                </button>
              </div>
            </section>
          )}

          {tab === "racha" && (
            <section>
              <h2>
                Mi constancia
              </h2>

              <div className="card mascota-box">
                <h3>
                  {
                    datos.nombreMascota
                  }
                </h3>

                <div className="mascota">
                  {mascota}
                </div>

                <p>
                  {mensaje}
                </p>
              </div>

              <div className="card">
                <h3>
                  Rachas actuales
                </h3>

                <div className="resumen">
                  <div className="resumen-item">
                    <strong>
                      Ejercicio
                    </strong>

                    <p>
                      {
                        rachaEjercicio
                      }{" "}
                      días
                    </p>
                  </div>

                  <div className="resumen-item">
                    <strong>
                      Alimentación
                    </strong>

                    <p>
                      {
                        rachaAlimentacion
                      }{" "}
                      días
                    </p>
                  </div>

                  <div className="resumen-item">
                    <strong>
                      Completa
                    </strong>

                    <p>
                      {rachaTotal}{" "}
                      días
                    </p>
                  </div>
                </div>
              </div>

              <div className="card">
                <h3>
                  Mis récords
                </h3>

                <p>
                  Ejercicio:{" "}
                  <strong>
                    {
                      rachaEjercicio
                    }{" "}
                    días
                  </strong>
                </p>

                <p>
                  Alimentación:{" "}
                  <strong>
                    {
                      rachaAlimentacion
                    }{" "}
                    días
                  </strong>
                </p>

                <p>
                  Completa:{" "}
                  <strong>
                    {rachaTotal}{" "}
                    días
                  </strong>
                </p>
              </div>

              <div className="card">
                <h3>
                  Datos de mi
                  constancia
                </h3>

                <canvas />

                <p className="suave">
                  Ejercicio
                  registrado:{" "}
                  {
                    Object.keys(
                      datos.ejercicio
                    ).length
                  }
                </p>

                <p className="suave">
                  Alimentación
                  registrada:{" "}
                  {
                    Object.keys(
                      datos.alimentacion
                    ).length
                  }
                </p>
              </div>
            </section>
          )}

          {tab === "perfil" && (
            <section>
              <h2>
                Perfil
              </h2>

              <div className="card">
                <h3>
                  Mis datos
                </h3>

                <p>
                  Nombre:{" "}
                  <strong>
                    {
                      datos.nombre
                    }
                  </strong>
                </p>

                <p>
                  Edad:{" "}
                  <strong>
                    {
                      datos.edad
                    }
                  </strong>
                </p>

                <p>
                  Género:{" "}
                  <strong>
                    {
                      datos.genero ||
                      "No indicado"
                    }
                  </strong>
                </p>

                <p>
                  Estatura:{" "}
                  <strong>
                    {
                      datos.estatura ||
                      "No indicada"
                    }
                  </strong>{" "}
                  cm
                </p>

                <p>
                  Peso inicial:{" "}
                  <strong>
                    {
                      datos.pesoInicial ||
                      "No indicado"
                    }
                  </strong>{" "}
                  kg
                </p>

                <p>
                  Fecha de inicio:{" "}
                  <strong>
                    {
                      datos.fechaInicio
                    }
                  </strong>
                </p>
              </div>

              <div className="card">
                <h3>
                  Mi mascota de
                  racha
                </h3>

                <label>
                  Nombre de la
                  mascota:
                </label>

                <input
                  value={
                    nombreMascota
                  }
                  onChange={(e) =>
                    setNombreMascota(
                      e.target.value
                    )
                  }
                />

                <button
                  className="btn"
                  onClick={() =>
                    setDatos(
                      (d) => ({
                        ...d,
                        nombreMascota:
                          nombreMascota.trim() ||
                          "Bloomy",
                      })
                    )
                  }
                >
                  Guardar nombre
                </button>
              </div>

              <div className="card">
                <h3>
                  Personalizar
                  tema
                </h3>

                <p className="suave">
                  Elige el estilo que
                  quieras usar en BLOOM.
                </p>

                <div className="temas">
                  {(
                    [
                      [
                        "verde",
                        "#79cfc1",
                        "Verde",
                      ],
                      [
                        "azul",
                        "#79b9cf",
                        "Azul",
                      ],
                      [
                        "lila",
                        "#a99bd8",
                        "Lila",
                      ],
                      [
                        "rosa",
                        "#dfa5b7",
                        "Rosa",
                      ],
                    ] as [
                      Theme,
                      string,
                      string
                    ][]
                  ).map(
                    ([
                      tema,
                      color,
                      texto,
                    ]) => (
                      <button
                        key={tema}
                        className={`tema ${
                          datos.tema ===
                          tema
                            ? "seleccionado"
                            : ""
                        }`}
                        onClick={() =>
                          setDatos(
                            (d) => ({
                              ...d,
                              tema,
                            })
                          )
                        }
                      >
                        <div
                          className="muestra"
                          style={{
                            background:
                              color,
                          }}
                        />

                        {texto}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="card">
                <h3>
                  Apariencia
                </h3>

                <button
                  className="btn"
                  onClick={() =>
                    setDatos(
                      (d) => ({
                        ...d,
                        modo: "claro",
                      })
                    )
                  }
                >
                  Claro
                </button>

                <button
                  className="btn"
                  style={{
                    marginLeft:10,
                  }}
                  onClick={() =>
                    setDatos(
                      (d) => ({
                        ...d,
                        modo: "oscuro",
                      })
                    )
                  }
                >
                  Oscuro
                </button>
              </div>
            </section>
          )}

        </div>
      </main>
    </>
  );
}