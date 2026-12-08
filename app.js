document.addEventListener("DOMContentLoaded", () => {
  // Pantallas principales
  const pantallaInicio = document.getElementById("pantalla-inicio");
  const appContenedor = document.getElementById("app-contenedor");
  const vistaAdulto = document.getElementById("vista-adulto");
  const vistaTrabajador = document.getElementById("vista-trabajador");
  const vistaFamilia = document.getElementById("vista-familia");
  const tituloVista = document.getElementById("titulo-vista");
  const subtituloVista = document.getElementById("subtitulo-vista");

  // 1. NAVEGACIÓN ENTRE LOS 3 PERFILES INICIALES Y SALIR
  document.querySelectorAll(".btn-perfil").forEach((btn) => {
    btn.addEventListener("click", () => {
      const perfil = btn.dataset.perfil;
      pantallaInicio.hidden = true;
      appContenedor.hidden = false;

      vistaAdulto.hidden = true;
      vistaTrabajador.hidden = true;
      vistaFamilia.hidden = true;

      if (perfil === "adulto") {
        vistaAdulto.hidden = false;
        tituloVista.textContent = "🧓 Portal Adulto Mayor";
        subtituloVista.textContent = "Espacios deportivos seguros y actividades verdes comunitarias";
      } else if (perfil === "trabajador") {
        vistaTrabajador.hidden = false;
        tituloVista.textContent = "💼 Portal Persona Natural o Trabajador";
        subtituloVista.textContent = "Canchas disponibles según tu ubicación y tiempo de traslado";
      } else if (perfil === "familia") {
        vistaFamilia.hidden = false;
        tituloVista.textContent = "👨‍👩‍👧‍👦 Portal Grupos y Familias";
        subtituloVista.textContent = "Áreas recreativas compartidas con normas claras";
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  document.querySelectorAll(".btn-salir-global").forEach((btn) => {
    btn.addEventListener("click", () => {
      appContenedor.hidden = true;
      pantallaInicio.hidden = false;
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  // =========================================================
  // 2. LÓGICA ADULTO MAYOR
  // =========================================================
  const inputBusquedaAdulto = document.getElementById("input-busqueda-adulto");
  const btnVoz = document.getElementById("btn-voz");
  const estadoVoz = document.getElementById("estado-voz");
  const itemsFiltrables = document.querySelectorAll("#vista-adulto .item-filtrable");

  function filtrarAdulto(texto) {
    const q = texto.toLowerCase().trim();
    let total = 0;
    itemsFiltrables.forEach((item) => {
      const contenido = item.textContent.toLowerCase() + " " + item.dataset.nombre;
      const coincide = contenido.includes(q);
      item.style.display = coincide ? "" : "none";
      if (coincide) total++;
    });
    estadoVoz.textContent = q === ""
      ? "Mostrando todos los espacios y actividades."
      : `Se encontraron ${total} resultados para "${texto}".`;
  }

  inputBusquedaAdulto.addEventListener("input", (e) => filtrarAdulto(e.target.value));

  // Búsqueda por voz
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SpeechRecognition) {
    const rec = new SpeechRecognition();
    rec.lang = "es-PE";
    btnVoz.addEventListener("click", () => {
      rec.start();
      btnVoz.textContent = "🎙️ Escuchando...";
      estadoVoz.textContent = "Hable ahora (ej. Losa, Parque, Ciclovía)...";
    });
    rec.onresult = (ev) => {
      const hablado = ev.results[0][0].transcript;
      inputBusquedaAdulto.value = hablado;
      filtrarAdulto(hablado);
      btnVoz.textContent = "🎤 Hablar";
    };
    rec.onerror = () => {
      btnVoz.textContent = "🎤 Hablar";
      estadoVoz.textContent = "No se pudo capturar la voz. Intente nuevamente o escriba.";
    };
  } else {
    btnVoz.disabled = true;
    btnVoz.textContent = "🎤 Voz no soportada";
  }

  // Botón "Más información" en Adulto Mayor
  const detallePanel = document.getElementById("detalle-lugar-adulto");
  const detalleTitulo = document.getElementById("detalle-titulo");
  const detalleUbi = document.getElementById("detalle-ubi");
  const detalleHorario = document.getElementById("detalle-horario");
  const detalleServicios = document.getElementById("detalle-servicios");
  let lugarDetalleActual = "";

  document.querySelectorAll(".btn-info-lugar").forEach((btn) => {
    btn.addEventListener("click", () => {
      lugarDetalleActual = btn.dataset.titulo;
      detalleTitulo.textContent = btn.dataset.titulo;
      detalleUbi.textContent = btn.dataset.ubi;
      detalleHorario.textContent = btn.dataset.horario;
      detalleServicios.textContent = btn.dataset.servicios;
      detallePanel.hidden = false;
      detallePanel.scrollIntoView({ behavior: "smooth" });
    });
  });

  document.getElementById("btn-cerrar-detalle").addEventListener("click", () => {
    detallePanel.hidden = true;
  });

  const selectAdultoEspacio = document.getElementById("adulto-espacio");
  const inputAdultoNombre = document.getElementById("adulto-nombre");

  document.getElementById("btn-reservar-desde-detalle").addEventListener("click", () => {
    selectAdultoEspacio.value = lugarDetalleActual;
    document.getElementById("panel-reserva-adulto").scrollIntoView({ behavior: "smooth" });
    inputAdultoNombre.focus();
  });

  document.querySelectorAll(".btn-elegir-adulto").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectAdultoEspacio.value = btn.dataset.espacio;
      document.getElementById("panel-reserva-adulto").scrollIntoView({ behavior: "smooth" });
      inputAdultoNombre.focus();
    });
  });

  // Formulario Reserva Adulto Mayor -> Reserva Exitosa
  const exitoAdulto = document.getElementById("exito-adulto");
  document.getElementById("form-adulto").addEventListener("submit", (e) => {
    e.preventDefault();
    const espacio = selectAdultoEspacio.value;
    const nombre = inputAdultoNombre.value.trim();
    if (!espacio || !nombre) return;

    exitoAdulto.innerHTML = `✅ ¡Reserva Exitosa!<br>Participante: ${nombre}<br>Espacio: ${espacio}`;
    exitoAdulto.hidden = false;
    e.target.reset();
  });

  // Botones de Barra Lateral Adulto Mayor (Disponibilidad, Otras opciones y Letra)
  const secDisponibilidad = document.getElementById("seccion-disponibilidad-adulto");
  const secOtrasOpciones = document.getElementById("seccion-otras-opciones-adulto");

  document.getElementById("btn-ver-disponibilidad").addEventListener("click", () => {
    secDisponibilidad.hidden = !secDisponibilidad.hidden;
    if (!secDisponibilidad.hidden) secDisponibilidad.scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("btn-ver-otras-opciones").addEventListener("click", () => {
    secOtrasOpciones.hidden = !secOtrasOpciones.hidden;
    if (!secOtrasOpciones.hidden) secOtrasOpciones.scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("btn-letra-adulto").addEventListener("click", (e) => {
    const activa = document.documentElement.classList.toggle("letra-grande");
    e.target.textContent = activa ? "🔍 Letra tamaño normal" : "🔍 Aumentar tamaño de letra";
  });

  // =========================================================
  // 3. LÓGICA PERSONA NATURAL O TRABAJADOR
  // =========================================================
  const cajaReservaTrabajador = document.getElementById("caja-reserva-trabajador");
  const spanEspacioTrabajador = document.getElementById("trabajador-espacio-elegido");
  const exitoTrabajador = document.getElementById("exito-trabajador");

  document.querySelectorAll(".btn-reservar-trabajador").forEach((btn) => {
    btn.addEventListener("click", () => {
      spanEspacioTrabajador.textContent = btn.dataset.espacio;
      cajaReservaTrabajador.hidden = false;
      exitoTrabajador.hidden = true;
      cajaReservaTrabajador.scrollIntoView({ behavior: "smooth" });
      document.getElementById("trabajador-nombre").focus();
    });
  });

  document.getElementById("form-trabajador").addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.getElementById("trabajador-nombre").value.trim();
    const dni = document.getElementById("trabajador-dni").value.trim();
    const espacio = spanEspacioTrabajador.textContent;

    if (dni.length !== 8 || isNaN(dni)) {
      alert("Por favor ingrese un DNI válido de 8 dígitos.");
      return;
    }

    exitoTrabajador.innerHTML = `✅ ¡Reserva Exitosa!<br>Titular: ${nombre} (DNI: ${dni})<br>Lugar: ${espacio}`;
    exitoTrabajador.hidden = false;
    e.target.reset();
  });

  const secAreasSociales = document.getElementById("seccion-areas-sociales");
  const secOtrasUbicaciones = document.getElementById("seccion-otras-ubicaciones");

  document.getElementById("btn-mas-areas-sociales").addEventListener("click", () => {
    secAreasSociales.hidden = !secAreasSociales.hidden;
    if (!secAreasSociales.hidden) secAreasSociales.scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("btn-otras-ubicaciones").addEventListener("click", () => {
    secOtrasUbicaciones.hidden = !secOtrasUbicaciones.hidden;
    if (!secOtrasUbicaciones.hidden) secOtrasUbicaciones.scrollIntoView({ behavior: "smooth" });
  });

  // =========================================================
  // 4. LÓGICA FAMILIAS Y GRUPOS
  // =========================================================
  const formContenedorFamilia = document.getElementById("form-contenedor-familia");
  const inputFamiliaFecha = document.getElementById("familia-fecha");
  const hoy = new Date().toISOString().split("T")[0];
  inputFamiliaFecha.setAttribute("min", hoy);
  inputFamiliaFecha.value = hoy;

  document.getElementById("btn-elegir-lugar-familia").addEventListener("click", () => {
    formContenedorFamilia.hidden = false;
    formContenedorFamilia.scrollIntoView({ behavior: "smooth" });
    document.getElementById("familia-cantidad").focus();
  });

  const exitoFamilia = document.getElementById("exito-familia");
  document.getElementById("form-familia").addEventListener("submit", (e) => {
    e.preventDefault();
    const lugar = document.getElementById("familia-lugar").value;
    const cantidad = parseInt(document.getElementById("familia-cantidad").value, 10);
    const fecha = inputFamiliaFecha.value;

    if (cantidad < 1 || cantidad > 10) {
      alert("La cantidad máxima permitida es de 10 personas.");
      return;
    }

    exitoFamilia.innerHTML = `✅ ¡Reserva Exitosa!<br>Área: ${lugar}<br>Grupo: ${cantidad} personas<br>Fecha: ${fecha}`;
    exitoFamilia.hidden = false;
  });
});