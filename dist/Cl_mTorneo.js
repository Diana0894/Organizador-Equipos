export default class Cl_mTorneo {
    constructor() {
        this.equipos = [];
    }
    agregarEquipo({ equipo, callback }) {
        // Verificar si el equipo ya existe en el arreglo
        const existe = this.equipos.find((e) => e.nombreEquipo.toLowerCase() === equipo.nombreEquipo.toLowerCase());
        if (existe) {
            callback(`El equipo ${equipo.nombreEquipo} ya existe en el torneo.`);
            return;
        }
        if (equipo.error()) {
            callback(equipo.error());
            return;
        }
        // Verificar si algun objeto es repetido
        for (const s of this.equipos) {
            if (s.existeJugador(equipo.licencia1) ||
                s.existeJugador(equipo.licencia2) ||
                s.existeJugador(equipo.licencia3) ||
                s.existeJugador(equipo.licencia4) ||
                s.existeJugador(equipo.licencia5)) {
                callback(`El equipo ${s.nombreEquipo} tiene jugadores repetidos.`);
                return;
            }
        }
        this.equipos.push(equipo);
        callback(false);
    }
    listar() {
        let equipos = [];
        this.equipos.forEach((e) => equipos.push(e.toJSON()));
        return equipos;
    }
}
