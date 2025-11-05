// ===== VARIÁVEIS GLOBAIS =====
let simulationData = [];
let evolutionChart = null;
let differenceChart = null;

// ===== FUNÇÕES DE CÁLCULO =====

/**
 * Calcula a data de início do ressarcimento (3 anos antes da citação)
 */
function calculateRefundStartDate(citationDate) {
    const [year, month] = citationDate.split('-').map(Number);
    const date = new Date(year, month - 1, 1);
    date.setFullYear(date.getFullYear() - 3);
    return date;
}

/**
 * Gera um array de datas mensais entre duas datas
 */
function generateMonthlyDates(startDate, endDate) {
    const dates = [];
    const [startYear, startMonth] = startDate.split('-').map(Number);
    const [endYear, endMonth] = endDate.split('-').map(Number);
    
    let currentYear = startYear;
    let currentMonth = startMonth;
    
    while (currentYear < endYear || (currentYear === endYear && currentMonth <= endMonth)) {
        dates.push({
            year: currentYear,
            month: currentMonth,
            date: new Date(currentYear, currentMonth - 1, 1),
            label: `${String(currentMonth).padStart(2, '0')}/${currentYear}`
        });
        
        currentMonth++;
        if (currentMonth > 12) {
            currentMonth = 1;
            currentYear++;
        }
    }
    
    return dates;
}

/**
 * Calcula a simulação de reajuste abusivo
 */
function calculateSimulation() {
    // Obter valores de entrada
    const clientName = document.getElementById('clientName').value;
    const initialValue = parseFloat(document.getElementById('initialValue').value) || 0;
    const startDate = document.getElementById('startDate').value;
    const citationDate = document.getElementById('citationDate').value;
    const endDate = document.getElementById('endDate').value;
    const scenarioType = parseInt(document.getElementById('scenarioType').value);
    
    // Validar entradas
    if (!initialValue || !startDate || !citationDate || !endDate) {
        alert('Por favor, preencha todos os campos obrigatórios.');
        return;
    }
    
    if (startDate > citationDate) {
        alert('A data de início deve ser anterior à data da citação.');
        return;
    }
    
    if (citationDate > endDate) {
        alert('A data da citação deve ser anterior à data final.');
        return;
    }
    
    // Calcular datas importantes
    const refundStartDate = calculateRefundStartDate(citationDate);
    const monthlyDates = generateMonthlyDates(startDate, endDate);
    
    // Inicializar dados de simulação
    simulationData = [];
    let currentCorrectValue = initialValue;
    let totalRefund = 0;
    let refundMonths = 0;
    let totalMonths = 0;
    let totalAdjustment = 0;
    let adjustmentCount = 0;
    
    // Dados de reajuste (exemplo baseado na planilha original)
    const adjustments = {
        '2017-07': 0.1997, // VCMH
        '2017-08': 0.4,    // Faixa etária
        '2018-07': 0.1885, // VCMH
        '2019-07': 0.1798, // VCMH
    };
    
    // Dados de valor cobrado (exemplo)
    const chargedValues = {
        '2016-07': 618.93,
        '2016-08': 618.93,
        '2016-09': 618.93,
        '2016-10': 618.93,
        '2016-11': 618.93,
        '2016-12': 618.93,
        '2017-01': 618.93,
        '2017-02': 618.93,
        '2017-03': 618.93,
        '2017-04': 618.93,
        '2017-05': 618.93,
        '2017-06': 618.93,
        '2017-07': 742.53,
        '2017-08': 1039.54,
        '2017-09': 1039.54,
        '2017-10': 1039.54,
        '2017-11': 1039.54,
        '2017-12': 1039.54,
        '2018-01': 1299.43,
        '2018-02': 1299.43,
        '2018-03': 1299.43,
        '2018-04': 1299.43,
        '2018-05': 1299.43,
        '2018-06': 1299.43,
        '2018-07': 1544.37,
        '2018-08': 1544.37,
        '2018-09': 1544.37,
        '2018-10': 1544.37,
        '2018-11': 1544.37,
        '2018-12': 1544.37,
        '2019-01': 1544.37,
        '2019-02': 1544.37,
        '2019-03': 1544.37,
        '2019-04': 1544.37,
        '2019-05': 1544.37,
        '2019-06': 1544.37,
        '2019-07': 1822.05,
        '2019-08': 1822.05,
        '2019-09': 1822.05,
        '2019-10': 1822.05,
        '2019-11': 1822.05,
        '2019-12': 1822.05,
        '2020-01': 1822.05,
        '2020-02': 1822.05,
        '2020-03': 1822.05,
        '2020-04': 1822.05,
        '2020-05': 1822.05,
        '2020-06': 1822.05,
    };
    
    // Processar cada mês
    monthlyDates.forEach((monthData, index) => {
        const monthKey = `${monthData.year}-${String(monthData.month).padStart(2, '0')}`;
        
        // Obter reajuste lícito (se houver)
        let legalAdjustment = adjustments[monthKey] || 0;
        
        // Aplicar lógica de cenário
        if (scenarioType === 1 && monthKey.includes('08')) {
            legalAdjustment = 0; // Apenas VCMH
        } else if (scenarioType === 2 && (monthKey.includes('07') || monthKey.includes('19'))) {
            legalAdjustment = 0; // Apenas Faixa Etária
        }
        
        // Calcular valor correto (com reajuste lícito)
        if (legalAdjustment > 0) {
            currentCorrectValue = currentCorrectValue * (1 + legalAdjustment);
            totalAdjustment += legalAdjustment;
            adjustmentCount++;
        }
        
        // Obter valor cobrado
        const chargedValue = chargedValues[monthKey] || currentCorrectValue;
        
        // Calcular diferença
        const difference = chargedValue - currentCorrectValue;
        
        // Verificar se está dentro do período ressarcível
        const isRefundable = monthData.date >= refundStartDate;
        const refundAmount = isRefundable && difference > 0 ? difference : 0;
        
        if (refundAmount > 0) {
            totalRefund += refundAmount;
            refundMonths++;
        }
        
        totalMonths++;
        
        // Adicionar aos dados de simulação
        simulationData.push({
            period: monthData.label,
            date: monthData.date,
            adjustment: legalAdjustment,
            correctValue: currentCorrectValue,
            chargedValue: chargedValue,
            difference: difference,
            isRefundable: isRefundable,
            refundAmount: refundAmount
        });
    });
    
    // Calcular valor ajustado (baseado no cenário)
    let adjustedValue = totalRefund;
    if (scenarioType === 2) {
        adjustedValue = totalRefund * 0.8; // Simulação: 20% menos para cenário de Faixa Etária
    }
    
    // Atualizar KPIs
    updateKPIs(totalRefund, currentCorrectValue, chargedValues[Object.keys(chargedValues).pop()] || currentCorrectValue, adjustedValue, scenarioType, refundMonths, totalMonths, totalAdjustment, adjustmentCount);
    
    // Atualizar tabela
    updateTable();
    
    // Atualizar gráficos
    updateCharts();
    
    // Atualizar resumo
    updateSummary(startDate, endDate, refundMonths, totalMonths - refundMonths, totalAdjustment, adjustmentCount);
}

/**
 * Atualiza os KPIs no Dashboard
 */
function updateKPIs(totalRefund, correctValue, chargedValue, adjustedValue, scenarioType, refundMonths, totalMonths, totalAdjustment, adjustmentCount) {
    // Total a Devolver
    document.getElementById('totalRefund').textContent = formatCurrency(totalRefund);
    document.getElementById('totalRefundMonths').textContent = `${refundMonths} meses ressarcíveis`;
    
    // Valor Correto Atual
    document.getElementById('currentCorrectValue').textContent = formatCurrency(correctValue);
    document.getElementById('currentCorrectDate').textContent = `Última atualização`;
    
    // Valor Cobrado Atual
    document.getElementById('currentChargedValue').textContent = formatCurrency(chargedValue);
    const difference = chargedValue - correctValue;
    document.getElementById('chargedDifference').textContent = `Diferença: ${formatCurrency(difference)}`;
    
    // Valor Atualizado (Cenário)
    document.getElementById('adjustedValue').textContent = formatCurrency(adjustedValue);
    const scenarioLabels = {
        1: 'Apenas VCMH',
        2: 'Apenas Faixa Etária',
        3: 'VCMH + Faixa Etária'
    };
    document.getElementById('scenarioLabel').textContent = scenarioLabels[scenarioType];
}

/**
 * Atualiza a tabela de detalhamento mensal
 */
function updateTable() {
    const tableBody = document.getElementById('tableBody');
    tableBody.innerHTML = '';
    
    simulationData.forEach(row => {
        const tr = document.createElement('tr');
        
        const prescribedClass = row.isRefundable ? 'refundable' : 'prescribed';
        const prescribedText = row.isRefundable ? 'Não' : 'Sim';
        
        tr.innerHTML = `
            <td>${row.period}</td>
            <td>${(row.adjustment * 100).toFixed(2)}%</td>
            <td>${formatCurrency(row.correctValue)}</td>
            <td>${formatCurrency(row.chargedValue)}</td>
            <td>${formatCurrency(row.difference)}</td>
            <td class="${prescribedClass}">${prescribedText}</td>
            <td class="${prescribedClass}">${formatCurrency(row.refundAmount)}</td>
        `;
        
        tableBody.appendChild(tr);
    });
}

/**
 * Atualiza os gráficos
 */
function updateCharts() {
    // Preparar dados para gráficos
    const labels = simulationData.map(d => d.period);
    const correctValues = simulationData.map(d => d.correctValue);
    const chargedValues = simulationData.map(d => d.chargedValue);
    const refundAmounts = simulationData.map(d => d.refundAmount);
    
    // Gráfico de Evolução
    const evolutionCtx = document.getElementById('evolutionChart').getContext('2d');
    
    if (evolutionChart) {
        evolutionChart.destroy();
    }
    
    evolutionChart = new Chart(evolutionCtx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Valor Correto (R$)',
                    data: correctValues,
                    borderColor: '#00D4FF',
                    backgroundColor: 'rgba(0, 212, 255, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 3,
                    pointBackgroundColor: '#00D4FF',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointHoverRadius: 5
                },
                {
                    label: 'Valor Cobrado (R$)',
                    data: chargedValues,
                    borderColor: '#FF6B6B',
                    backgroundColor: 'rgba(255, 107, 107, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 3,
                    pointBackgroundColor: '#FF6B6B',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointHoverRadius: 5
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            interaction: {
                mode: 'index',
                intersect: false
            },
            plugins: {
                legend: {
                    labels: {
                        color: '#B0B8C1',
                        usePointStyle: true,
                        padding: 15,
                        font: {
                            size: 12,
                            weight: '600'
                        }
                    }
                },
                filler: {
                    propagate: true
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    grid: {
                        color: 'rgba(45, 55, 72, 0.5)',
                        drawBorder: false
                    },
                    ticks: {
                        color: '#B0B8C1',
                        callback: function(value) {
                            return 'R$ ' + value.toLocaleString('pt-BR', { maximumFractionDigits: 0 });
                        }
                    }
                },
                x: {
                    grid: {
                        display: false,
                        drawBorder: false
                    },
                    ticks: {
                        color: '#B0B8C1',
                        maxRotation: 45,
                        minRotation: 0
                    }
                }
            }
        }
    });
    
    // Gráfico de Diferença Acumulada
    const differenceCtx = document.getElementById('differenceChart').getContext('2d');
    
    if (differenceChart) {
        differenceChart.destroy();
    }
    
    // Calcular diferença acumulada
    let accumulatedRefund = 0;
    const accumulatedRefunds = refundAmounts.map(amount => {
        accumulatedRefund += amount;
        return accumulatedRefund;
    });
    
    differenceChart = new Chart(differenceCtx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Diferença Acumulada (R$)',
                    data: accumulatedRefunds,
                    backgroundColor: 'rgba(81, 207, 102, 0.6)',
                    borderColor: '#51CF66',
                    borderWidth: 2,
                    borderRadius: 4,
                    hoverBackgroundColor: 'rgba(81, 207, 102, 0.8)'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            indexAxis: undefined,
            plugins: {
                legend: {
                    labels: {
                        color: '#B0B8C1',
                        usePointStyle: true,
                        padding: 15,
                        font: {
                            size: 12,
                            weight: '600'
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(45, 55, 72, 0.5)',
                        drawBorder: false
                    },
                    ticks: {
                        color: '#B0B8C1',
                        callback: function(value) {
                            return 'R$ ' + value.toLocaleString('pt-BR', { maximumFractionDigits: 0 });
                        }
                    }
                },
                x: {
                    grid: {
                        display: false,
                        drawBorder: false
                    },
                    ticks: {
                        color: '#B0B8C1',
                        maxRotation: 45,
                        minRotation: 0
                    }
                }
            }
        }
    });
}

/**
 * Atualiza o resumo da análise
 */
function updateSummary(startDate, endDate, refundMonths, prescribedMonths, totalAdjustment, adjustmentCount) {
    const [startYear, startMonth] = startDate.split('-').map(Number);
    const [endYear, endMonth] = endDate.split('-').map(Number);
    
    const startDateStr = `${String(startMonth).padStart(2, '0')}/${startYear}`;
    const endDateStr = `${String(endMonth).padStart(2, '0')}/${endYear}`;
    
    document.getElementById('summaryPeriod').textContent = `${startDateStr} a ${endDateStr}`;
    document.getElementById('summaryRefundMonths').textContent = refundMonths;
    document.getElementById('summaryPrescribedMonths').textContent = prescribedMonths;
    
    const avgAdjustment = adjustmentCount > 0 ? (totalAdjustment / adjustmentCount * 100).toFixed(2) : 0;
    document.getElementById('summaryAvgAdjustment').textContent = `${avgAdjustment}%`;
    
    const totalOvercharge = simulationData.reduce((sum, row) => sum + row.difference, 0);
    const avgOvercharge = simulationData.length > 0 ? totalOvercharge / simulationData.length : 0;
    document.getElementById('summaryAvgOvercharge').textContent = formatCurrency(avgOvercharge);
}

/**
 * Formata um valor como moeda brasileira
 */
function formatCurrency(value) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value);
}

/**
 * Exporta os dados para Excel
 */
function exportToExcel() {
    if (simulationData.length === 0) {
        alert('Por favor, calcule a simulação antes de exportar.');
        return;
    }
    
    // Preparar dados para exportação
    const exportData = simulationData.map(row => ({
        'Período': row.period,
        'Reajuste Lícito (%)': (row.adjustment * 100).toFixed(2),
        'Valor Correto (R$)': row.correctValue.toFixed(2),
        'Valor Cobrado (R$)': row.chargedValue.toFixed(2),
        'Diferença (R$)': row.difference.toFixed(2),
        'Prescrito?': row.isRefundable ? 'Não' : 'Sim',
        'A Devolver (R$)': row.refundAmount.toFixed(2)
    }));
    
    // Criar workbook
    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Simulação');
    
    // Definir largura das colunas
    worksheet['!cols'] = [
        { wch: 12 },
        { wch: 18 },
        { wch: 18 },
        { wch: 18 },
        { wch: 18 },
        { wch: 12 },
        { wch: 18 }
    ];
    
    // Salvar arquivo
    const clientName = document.getElementById('clientName').value || 'Simulacao';
    XLSX.writeFile(workbook, `Reajuste_${clientName}_${new Date().toISOString().split('T')[0]}.xlsx`);
}

// ===== INICIALIZAÇÃO =====

document.addEventListener('DOMContentLoaded', function() {
    // Calcular simulação inicial com dados de exemplo
    calculateSimulation();
});
