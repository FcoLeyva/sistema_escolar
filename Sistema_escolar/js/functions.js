const espanoles = [
  "Garcia", "Rodriguez", "Gonzalez", "Fernandez", "Lopez",
  "Martinez", "Sanchez", "Perez", "Gomez", "Martin",
  "Jimenez", "Ruiz", "Hernandez", "Diaz", "Moreno",
  "Alvarez", "Munoz", "Romero", "Alonso", "Gutierrez",
  "Navarro", "Torres", "Dominguez", "Vazquez", "Ramos",
  "Gil", "Ramirez", "Serrano", "Blanco", "Molina",
  "Morales", "Suarez", "Ortega", "Delgado", "Castro",
  "Ortiz", "Rubio", "Marin", "Sanz", "Iglesias",
  "Medina", "Cortes", "Castillo", "Garrido", "Santos",
  "Lozano", "Guerrero", "Cano", "Prieto", "Mendez",
  "Cruz", "Calvo", "Gallego", "Vidal", "Leon",
  "Herrera", "Marquez", "Pena", "Flores", "Campos",
  "Cabrera", "Reyes", "Vega", "Fuentes", "Carrasco",
  "Diez", "Caballero", "Nieto", "Aguilar", "Pascual",
  "Santana", "Herrero", "Montero", "Lorenzo", "Hidalgo",
  "Ibanez", "Gimenez", "Ferrer", "Duran", "Vicente",
  "Benitez", "Mora", "Arias", "Carmona", "Crespo",
  "Roman", "Pastor", "Soto", "Saez", "Velasco",
  "Soler", "Moya", "Esteban", "Parra", "Bravo",
  "Rojas", "Pardo", "Acosta", "Miranda"
];

const franceses = [
  "Martin", "Bernard", "Thomas", "Petit", "Robert",
  "Richard", "Durand", "Dubois", "Moreau", "Laurent",
  "Simon", "Michel", "Lefebvre", "Leroy", "Roux",
  "David", "Bertrand", "Morel", "Fournier", "Girard",
  "Bonnet", "Dupont", "Lambert", "Fontaine", "Rousseau",
  "Vincent", "Muller", "Lefevre", "Faure", "Andre",
  "Mercier", "Blanc", "Guerin", "Boyer", "Garnier",
  "Chevalier", "Francois", "Legrand", "Gauthier", "Garcia",
  "Perrin", "Robin", "Clement", "Morin", "Nicolas",
  "Henry", "Roussel", "Mathieu", "Gautier", "Masson",
  "Marchand", "Duval", "Denis", "Dumont", "Marie",
  "Lemaire", "Noel", "Meyer", "Dufour", "Meunier",
  "Brun", "Blanchard", "Giraud", "Joly", "Riviere",
  "Lucas", "Brunet", "Gaillard", "Barbier", "Arnaud",
  "Martinez", "Gerard", "Roche", "Renard", "Schmitt",
  "Roy", "Leroux", "Colin", "Vidal", "Caron",
  "Picard", "Roger", "Fabre", "Aubert", "Lemoine",
  "Renaud", "Dumas", "Lacroix", "Olivier", "Philippe",
  "Bourgeois", "Pierre", "Benoit", "Rey", "Leclerc",
  "Guillaume", "Adam", "Poirier", "Charpentier"
];

const irlandeses = [
  "Liam", "Sean", "Conor", "Cian", "Oisin", "Fionn",
  "Ronan", "Declan", "Aidan", "Patrick", "Eoin", "Finn",
  "Darragh", "Cathal", "Tadhg", "Cillian", "Niall",
  "Padraig", "Dylan", "Brendan", "Kevin", "Cormac",
  "Shane", "Brian", "Rory", "Colm", "Donal", "Eoghan",
  "Tiernan", "Lorcan", "Aisling", "Aoife", "Saoirse",
  "Niamh", "Ciara", "Caoimhe", "Siobhan", "Orla",
  "Maeve", "Grainne", "Roisin", "Deirdre", "Fiona",
  "Brigid", "Sinead", "Eimear", "Clodagh", "Aine",
  "Mairead", "Eilis", "Erin", "Molly", "Riona",
  "Muireann", "Blathnaid", "Keeva", "Alannah", "Cara",
  "Tara", "Una", "Eabha", "Ailbhe", "Sorcha",
  "Iseult", "Fiachra", "Aengus", "Ardal", "Brennan",
  "Caelan", "Daire", "Eanna", "Fergus", "Gearoid",
  "Iarlaith", "Keiran", "Malachy", "Odhran", "Phelan",
  "Quinn", "Senan", "Ultan", "Ailill", "Blaine",
  "Carney", "Donnacha", "Enda", "Fearghal", "Galvin",
  "Ivor", "Kieran", "Murtagh", "Nevan", "Owen",
  "Riordan", "Turlough", "Uilliam", "Wallace", "Zara"
];

const portugueses = [
  "João", "Miguel", "Francisco", "Afonso", "Gabriel",
  "Martim", "Rodrigo", "Duarte", "Guilherme", "Pedro",
  "Tiago", "Rafael", "Lucas", "Mateus", "Tomás",
  "Diogo", "Gonçalo", "André", "Bruno", "Henrique",
  "Manuel", "António", "José", "Ricardo", "Filipe",
  "Nuno", "Rui", "Vasco", "Dinis", "Salvador",
  "Bernardo", "Simão", "Leonor", "Matilde", "Beatriz",
  "Mariana", "Carolina", "Inês", "Sofia", "Maria",
  "Ana", "Margarida", "Catarina", "Francisca", "Joana",
  "Rita", "Madalena", "Clara", "Laura", "Alice",
  "Isabel", "Teresa", "Constança", "Benedita", "Lara",
  "Diana", "Camila", "Luísa", "Eva", "Vitória",
  "Eduarda", "Gabriela", "Raquel", "Patrícia", "Daniela",
  "Helena", "Amélia", "Cecília", "Lígia", "Rosa",
  "Olívia", "Érica", "Marta", "Sílvia", "Bruna",
  "Débora", "Júlia", "Emília", "Carla", "Fátima",
  "Noémia", "Lurdes", "Filipa", "Mónica",
  "Susana", "Cristina", "Alexandra", "Vera", "Andreia",
  "Sónia", "Mafalda", "Tatiana", "Lúcia",
  "Yara", "Ariana", "Emanuel", "Leandro"
];

const TOTAL_ALUMNOS = 50000;
const FILAS_POR_INSERT = 1000; // lotes pequeños para no exceder max_allowed_packet
const MATRICULA_INICIAL = 24107000;

const CAMPOS = ["matricula", "apellido1", "apellido2", "nombre", "fecha_nacimiento", "sexo", "correo"];

// Aquí se guardan los alumnos generados
let alumnos = [];

// Configuración de cada formato de exportación
const FORMATOS = {
    sql:  { extension: "sql",  mime: "text/plain",         convertir: aSQL },
    csv:  { extension: "csv",  mime: "text/csv",           convertir: aCSV },
    json: { extension: "json", mime: "application/json",   convertir: aJSON },
    xml:  { extension: "xml",  mime: "application/xml",    convertir: aXML }
};

function elegir(lista) {
    return lista[Math.floor(Math.random() * lista.length)];
}

function generarNombre() {
    // 50% un nombre irlandés, 50% nombre portugués + nombre irlandés
    if (Math.random() < 0.5) {
        return elegir(irlandeses);
    }
    return elegir(portugueses) + " " + elegir(irlandeses);
}

function generarSexo() {
    return elegir(["H", "M", "N"]);
}

function generarFechaNacimiento() {
    const inicio = new Date(1980, 0, 1);
    const fin = new Date(2013, 11, 31);

    const fecha = new Date(
        inicio.getTime() +
        Math.random() * (fin.getTime() - inicio.getTime() + 1)
    );

    const anio = fecha.getFullYear();
    const mes = String(fecha.getMonth() + 1).padStart(2, "0");
    const dia = String(fecha.getDate()).padStart(2, "0");

    return `${anio}-${mes}-${dia}`;
}

function formatoSeleccionado() {
    return document.getElementById("formato").value;
}

// ---------- Generación de datos ----------

function generar() {
    alumnos = [];
    let matricula = MATRICULA_INICIAL;

    for (let i = 1; i <= TOTAL_ALUMNOS; i++) {
        matricula++;

        alumnos.push({
            matricula: matricula,
            apellido1: elegir(franceses),
            apellido2: elegir(espanoles),
            fecha_nacimiento: generarFechaNacimiento(),
            nombre: generarNombre(),
            sexo: generarSexo(),
            correo: `${matricula}@unikino.edu.mx`
        });
    }
    mostrar();
    console.log(`Se generaron ${TOTAL_ALUMNOS} alumnos`);
}

// Muestra los datos en pantalla con el formato elegido en el combo box
function mostrar() {
    const salida = document.getElementById("salida");

    if (alumnos.length === 0) {
        salida.textContent = "";
        return;
    }

    salida.textContent = FORMATOS[formatoSeleccionado()].convertir(alumnos);
}

// ---------- Convertidores ----------

function escaparSQL(texto) {
    return String(texto).replace(/'/g, "''");
}

function aSQL(lista) {
    const partes = [];

    partes.push(`CREATE DATABASE IF NOT EXISTS sistema_escolar
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE sistema_escolar;

SET NAMES utf8mb4;

CREATE TABLE IF NOT EXISTS alumnos7 (
    matricula BIGINT PRIMARY KEY,
    apellido1 VARCHAR(50) NOT NULL,
    apellido2 VARCHAR(50),
    nombre    VARCHAR(100) NOT NULL,
    fecha_nacimiento DATE NOT NULL,
    sexo      CHAR(1) NOT NULL,
    correo    VARCHAR(100) NOT NULL UNIQUE,

    CONSTRAINT CHK_Matricula
        CHECK (matricula BETWEEN 10000000 AND 99999999),

    CONSTRAINT CHK_Apellido1
        CHECK (CHAR_LENGTH(apellido1) > 0 AND apellido1 NOT LIKE '% %'),

    CONSTRAINT CHK_Sexo
        CHECK (sexo IN ('H', 'M', 'N'))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

`);

    const encabezado = `INSERT INTO alumnos7 (${CAMPOS.join(", ")}) VALUES\n`;

    lista.forEach((a, i) => {
        // Al inicio de cada bloque se abre un INSERT nuevo
        if (i % FILAS_POR_INSERT === 0) {
            partes.push(encabezado);
        }

        // Última fila del bloque (o del total): termina con ; el resto con ,
        const ultimaDelBloque = ((i + 1) % FILAS_POR_INSERT === 0) || (i === lista.length - 1);
        const cierre = ultimaDelBloque ? ";\n\n" : ",\n";

        partes.push(
            `(${a.matricula}, '${escaparSQL(a.apellido1)}', '${escaparSQL(a.apellido2)}', ` +
            `'${escaparSQL(a.nombre)}', '${a.fecha_nacimiento}', '${a.sexo}', '${escaparSQL(a.correo)}')${cierre}`
        );
    });

    return partes.join("");
}

function escaparCSV(valor) {
    const texto = String(valor);
    // Si trae comas, comillas o saltos de línea, se encierra entre comillas dobles
    if (/[",\n\r]/.test(texto)) {
        return `"${texto.replace(/"/g, '""')}"`;
    }
    return texto;
}

function aCSV(lista) {
    const filas = [CAMPOS.join(",")];

    for (const a of lista) {
        filas.push(CAMPOS.map(campo => escaparCSV(a[campo])).join(","));
    }

    return filas.join("\n") + "\n";
}

function aJSON(lista) {
    return JSON.stringify(lista, null, 2);
}

function escaparXML(valor) {
    return String(valor)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&apos;");
}

function aXML(lista) {
    const partes = ['<?xml version="1.0" encoding="UTF-8"?>\n<alumnos>\n'];

    for (const a of lista) {
        partes.push("  <alumno>\n");
        for (const campo of CAMPOS) {
            partes.push(`    <${campo}>${escaparXML(a[campo])}</${campo}>\n`);
        }
        partes.push("  </alumno>\n");
    }

    partes.push("</alumnos>\n");
    return partes.join("");
}

// ---------- Guardado ----------

function guardar() {
    if (alumnos.length === 0) {
        alert("Primero genera los alumnos");
        return;
    }

    const formato = FORMATOS[formatoSeleccionado()];
    let texto = formato.convertir(alumnos);

    // El CSV lleva BOM para que Excel lea bien los acentos.
    // SQL, JSON y XML van en UTF-8 sin BOM.
    if (formato.extension === "csv") {
        texto = "\uFEFF" + texto;
    }

    const blob = new Blob([texto], { type: `${formato.mime};charset=utf-8` });
    const url = URL.createObjectURL(blob);

    const enlace = document.createElement("a");
    enlace.href = url;
    enlace.download = `alumnos7.${formato.extension}`;
    enlace.style.display = "none";
    document.body.appendChild(enlace);
    enlace.click();
    document.body.removeChild(enlace);

    URL.revokeObjectURL(url);
}
