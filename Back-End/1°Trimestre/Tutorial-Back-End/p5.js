function calcularSinal(distancia) { 
    return 100 / distancia; 
}

const verificarSinal = (sinal) => { 
    return sinal > 20 ? `Sinal OK: ${sinal}%` : `Sinal FRACO`; 
};

function calcularVelocidade(distancia, tempo) { 
    return distancia / tempo; 
}

const alertaBateria = (nivel) => { 
    return nivel <= 15 ? `CRÍTICO: Bateria em ${nivel}%!`:`Bateria OK`; 
};

console.log("=== INICIANDO DIAGNÓSTICO ===");

console.log("Teste 1 (sinal):", verificarSinal(15));
console.log("Teste 2 (velocidade):", calcularVelocidade(50,5)); 
console.log("Teste 3 (Bateria 10):", alertaBateria(10)); 
console.log("Teste 4 (Bateria 50):", alertaBateria(50)); 
