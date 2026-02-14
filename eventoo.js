let angle = 0;
let rotating = false;

function actualizar() {
    let Q0 = parseFloat(document.getElementById("Q0").value);
    let I0 = parseFloat(document.getElementById("I0").value);

    document.getElementById("Q0val").textContent = Q0;
    document.getElementById("I0val").textContent = I0;

    document.getElementById("sol").innerHTML =
        `q(t) = ${Q0.toFixed(1)}·cos(2t) + ${(I0 / 2).toFixed(1)}·sin(2t)`;

    // Datos 2D
    let t = [], q = [];
    for (let i = 0; i <= 500; i++) {
        let ti = i * 0.02;
        t.push(ti);
        q.push(Q0 * Math.cos(2 * ti) + (I0 / 2) * Math.sin(2 * ti));
    }

    Plotly.newPlot("graph2D", [{
        x: t,
        y: q,
        mode: "lines",
        line: { color: "#e3d9ff", width: 4 }
    }], {
        paper_bgcolor: "#1a1b2e",
        plot_bgcolor: "#1a1b2e",
        font: { color: "white" },
        title: "Gráfica 2D de q(t)"
    });

    // Datos 3D
    let dq = q.map((val, i) => i === 0 ? 0 : (q[i] - q[i-1]) / 0.02);

    let trace3D = {
        x: t,
        y: q,
        z: dq,
        type: "scatter3d",
        mode: "lines",
        line: { width: 6, color: "#ffffff" }
    };

    Plotly.newPlot("graph3D", [trace3D], {
        paper_bgcolor: "#1a1b2e",
        font: { color: "white" },
        title: "Gráfica 3D (q, dq/dt, t)",
        scene: {
            xaxis: { title: "t", backgroundcolor: "#242540" },
            yaxis: { title: "q(t)", backgroundcolor: "#242540" },
            zaxis: { title: "dq/dt", backgroundcolor: "#242540" }
        }
    });

    iniciarRotación();
}

function iniciarRotación() {
    if (rotating) return;
    rotating = true;

    setInterval(() => {
        angle += 0.03;
        let cam = {
            eye: {
                x: 1.7 * Math.cos(angle),
                y: 1.7 * Math.sin(angle),
                z: 1.2
            }
        };
        Plotly.relayout("graph3D", { "scene.camera": cam });
    }, 50);
}

document.querySelectorAll("input").forEach(s => {
    s.addEventListener("input", actualizar);
});

actualizar();
