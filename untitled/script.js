const sqlData = `
(28381, '2024-08-18', '20:30:01', 'LAB-1823-SW', '172.20.66.252', 'C0:67:AF:A2:E5:00', 'Cisco', 'WS-C3750X-24S', 'FDO1903B34U', '15.2(2)E7', 'CP2505'),
(28382, '2024-08-18', '20:30:01', 'AUTO-SW-DIST-SEC-FD', '172.20.66.253', 'C0:67:AF:A2:E5:00', 'Cisco', 'WS-C3750X-24S', 'FDO1733P28W', '15.2(4)E10', 'CP2503'),
(28383, '2024-08-18', '20:30:01', 'AUTO-SW-DIST-PRI-FE', '172.20.66.254', '74:A0:2F:35:F6:00', 'Cisco', 'WS-C3750X-24S', 'FDO1845F2WD', '15.2(4)E10', 'CP2509'),
(28384, '2024-08-18', '20:30:01', 'NUTRA-RTD-MASTER', '10.100.50.1', '00:00:00:00:00:00', 'Cisco', 'Such', 'Such', 'Instance', 'CP2823'),
(28385, '2024-08-18', '20:30:01', 'NUTRA-RTD-SLAVE-1', '10.100.50.2', '00:00:00:00:00:00', 'Cisco', 'Such', 'Such', 'Instance', 'CP2823'),
(28386, '2024-08-18', '20:30:01', 'LAB-1824-SW', '172.20.66.255', 'C0:67:AF:A2:E5:00', 'Cisco', 'WS-C3750X-24S', 'FDO1903B34U', '15.2(2)E7', 'CP2505'),
(28387, '2024-08-18', '20:30:01', 'SERVER-ROOM-SW', '192.168.1.1', 'AABBCCDD1122', 'HP', 'ProCurve 2920', 'J9727A', '15.2.0.1', 'SRV-01'),
(28388, '2024-08-18', '20:30:01', 'OFFICE-SW-1', '192.168.1.2', 'CCDDFF112233', 'Aruba', '2930F', 'JL261A', 'WC.16.08.0007', 'OFF-01'),
(28389, '2024-08-18', '20:30:01', 'OFFICE-SW-2', '192.168.1.3', 'AABBEE112244', 'Juniper', 'EX2200', 'E6507A', '12.3R12.9', 'OFF-02'),
(28390, '2024-08-18', '20:30:01', 'WAREHOUSE-SW', '192.168.1.4', 'FF2244116677', 'Dell', 'PowerSwitch S4048', 'CN113', '9.14(2.14)', 'WHS-01'),
(28391, '2024-08-18', '20:30:01', 'DATA-CENTER-SW-CORE', '10.1.1.1', '112233445566', 'Cisco', 'Nexus 9000', 'ABCDEF123456', '7.0(3)I7(1)', 'DC-MAIN'),
(28392, '2024-08-18', '20:30:01', 'DATA-CENTER-SW-DIST', '10.1.1.2', '223344556677', 'Cisco', 'Catalyst 9500', 'GHIJKL789012', '16.9.1', 'DC-DIST'),
(28393, '2024-08-18', '20:30:01', 'LAB-1901-SW', '172.20.67.1', '334455667788', 'HP', 'ProCurve 5400', 'MNOQRS345678', 'K.15.11.0004', 'CP1901'),
(28394, '2024-08-18', '20:30:01', 'LAB-1902-SW', '172.20.67.2', '445566778899', 'Aruba', '3810M', 'TUVWXYZ90123', 'KA.16.03.0007', 'CP1902'),
(28395, '2024-08-18', '20:30:01', 'LAB-1903-SW', '172.20.67.3', '556677889900', 'Juniper', 'EX4300', 'EFGHIJ456789', '14.1X53-D40.8', 'CP1903');
`;

// Função para parsear a string SQL e convertê-la em um array de objetos.
function parseSqlData(dataString) {
    const records = dataString.trim().split('),');
    const parsedData = records.map(record => {
        const values = record.replace(/[\(\)]/g, '').trim().split(',').map(v => v.trim().replace(/'/g, ''));
        return {
            REGISTRO: parseInt(values[0], 10),
            DATA: values[1],
            HORA: values[2],
            HOSTNAME: values[3],
            IP_ADDRESS: values[4],
            MAC_ADDRESS: values[5],
            MARCA: values[6],
            MODELO: values[7],
            NUM_SERIE: values[8],
            VERSAO: values[9],
            LOCALIZACAO: values[10]
        };
    });
    return parsedData;
}

const switchesData = parseSqlData(sqlData);

// Função para contar e agrupar dados por uma chave específica.
function countByKey(data, key) {
    const counts = {};
    data.forEach(item => {
        const value = item[key];
        counts[value] = (counts[value] || 0) + 1;
    });
    return counts;
}

// 1. População dos KPIs
document.getElementById('total-dispositivos').textContent = switchesData.length;

// Lógica fictícia para online/offline, já que o SQL não tem essa coluna.
const onlineCount = Math.floor(switchesData.length * 0.85); // 85% online
const offlineCount = switchesData.length - onlineCount;
document.getElementById('online-dispositivos').textContent = onlineCount;
document.getElementById('offline-dispositivos').textContent = offlineCount;


// 2. Criação dos gráficos

// Gráfico de Pizza por Fabricante (Marca)
const dispositivosPorFabricante = countByKey(switchesData, 'MARCA');
const fabricantesLabels = Object.keys(dispositivosPorFabricante);
const fabricantesCounts = Object.values(dispositivosPorFabricante);

new Chart(
    document.getElementById('dispositivosPorFabricanteChart'),
    {
        type: 'doughnut',
        data: {
            labels: fabricantesLabels,
            datasets: [{
                label: 'Dispositivos por Fabricante',
                data: fabricantesCounts,
                backgroundColor: [
                    '#007bff', '#28a745', '#ffc107', '#dc3545', '#6c757d', '#17a2b8', '#20c997', '#fd7e14'
                ]
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'top',
                },
                title: {
                    display: true,
                    text: 'Switches por Fabricante'
                }
            }
        }
    }
);

// Gráfico de Pizza por Tipo (Modelo, para fins de demonstração)
const dispositivosPorTipo = countByKey(switchesData, 'MODELO');
const tiposLabels = Object.keys(dispositivosPorTipo);
const tiposCounts = Object.values(dispositivosPorTipo);

new Chart(
    document.getElementById('dispositivosPorTipoChart'),
    {
        type: 'pie',
        data: {
            labels: tiposLabels,
            datasets: [{
                label: 'Dispositivos por Tipo',
                data: tiposCounts,
                backgroundColor: [
                    '#007bff', '#28a745', '#ffc107', '#dc3545', '#6c757d', '#17a2b8', '#20c997', '#fd7e14'
                ]
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'top',
                },
                title: {
                    display: true,
                    text: 'Switches por Modelo'
                }
            }
        }
    }
);


// Gráfico de Barras por Localização
const dispositivosPorLocalizacao = countByKey(switchesData, 'LOCALIZACAO');
const localizacoesLabels = Object.keys(dispositivosPorLocalizacao);
const localizacoesCounts = Object.values(dispositivosPorLocalizacao);

new Chart(
    document.getElementById('dispositivosPorLocalizacaoChart'),
    {
        type: 'bar',
        data: {
            labels: localizacoesLabels,
            datasets: [{
                label: 'Número de Dispositivos',
                data: localizacoesCounts,
                backgroundColor: '#007bff',
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                },
                title: {
                    display: true,
                    text: 'Contagem de Switches por Localização'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Quantidade'
                    },
                    ticks: {
                        stepSize: 1
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Localização'
                    }
                }
            }
        }
    }
);


// 3. População da tabela
const tableBody = document.querySelector('#tabela-inventario tbody');
switchesData.forEach(item => {
    const row = document.createElement('tr');
    row.innerHTML = `
        <td>${item.REGISTRO}</td>
        <td>${item.DATA}</td>
        <td>${item.HORA}</td>
        <td>${item.HOSTNAME}</td>
        <td>${item.IP_ADDRESS}</td>
        <td>${item.MAC_ADDRESS}</td>
        <td>${item.MARCA}</td>
        <td>${item.MODELO}</td>
        <td>${item.NUM_SERIE}</td>
        <td>${item.VERSAO}</td>
        <td>${item.LOCALIZACAO}</td>
    `;
    tableBody.appendChild(row);
});