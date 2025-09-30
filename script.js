document.addEventListener('DOMContentLoaded', function() {
    // Elementos de entrada
    const leadsPerMonth = document.getElementById('leadsPerMonth');
    const currentAttendanceRate = document.getElementById('currentAttendanceRate');
    const currentConversionRate = document.getElementById('currentConversionRate');
    const averageTicket = document.getElementById('averageTicket');
    const costPerLead = document.getElementById('costPerLead');
    const aiAttendanceRate = document.getElementById('aiAttendanceRate');
    const aiConversionRate = document.getElementById('aiConversionRate');
    const setupCost = document.getElementById('setupCost');
    const monthlyCost = document.getElementById('monthlyCost');
    
    // Validação de entrada
    function validateInputs() {
        const inputs = [
            leadsPerMonth, currentAttendanceRate, currentConversionRate, 
            averageTicket, costPerLead, aiAttendanceRate, aiConversionRate, 
            setupCost, monthlyCost
        ];
        
        inputs.forEach(input => {
            const value = parseFloat(input.value);
            
            // Remover classes de validação anteriores
            input.classList.remove('valid', 'invalid');
            
            // Verificar se o valor é um número válido e positivo
            if (isNaN(value) || value < 0) {
                input.classList.add('invalid');
                showFeedback(input, 'Por favor, insira um valor numérico positivo.');
            } else {
                input.classList.add('valid');
                
                // Validações específicas para porcentagens
                if (input === currentAttendanceRate || input === aiAttendanceRate || 
                    input === currentConversionRate || input === aiConversionRate) {
                    if (value > 100) {
                        input.classList.remove('valid');
                        input.classList.add('invalid');
                        showFeedback(input, 'A porcentagem não pode ser maior que 100%.');
                    }
                }
            }
        });
    }
    
    // Exibir feedback visual
    function showFeedback(input, message) {
        // Remover feedback anterior
        const existingFeedback = input.parentElement.querySelector('.feedback-message');
        if (existingFeedback) {
            existingFeedback.remove();
        }
        
        // Se o input for inválido, mostrar mensagem
        if (input.classList.contains('invalid')) {
            const feedbackElement = document.createElement('div');
            feedbackElement.className = 'feedback-message';
            feedbackElement.textContent = message;
            input.parentElement.appendChild(feedbackElement);
            
            // Remover após 3 segundos
            setTimeout(() => {
                feedbackElement.remove();
            }, 3000);
        }
    }

    // Elementos de saída
    const currentAttendancePercent = document.getElementById('currentAttendancePercent');
    const lostOpportunities = document.getElementById('lostOpportunities');
    const aiAttendancePercent = document.getElementById('aiAttendancePercent');
    const currentRevenue = document.getElementById('currentRevenue');
    const projectedRevenue = document.getElementById('projectedRevenue');
    const annualInvestment = document.getElementById('annualInvestment');
    const roiMultiplier = document.getElementById('roiMultiplier');
    const currentSales = document.getElementById('currentSales');
    const aiSales = document.getElementById('aiSales');
    const additionalSales = document.getElementById('additionalSales');
    const recoveredValue = document.getElementById('recoveredValue');
    const recoveredLeads = document.getElementById('recoveredLeads');
    const currentMonthlyRevenue = document.getElementById('currentMonthlyRevenue');
    const currentSalesCalc = document.getElementById('currentSalesCalc');
    const averageTicketInfo = document.getElementById('averageTicketInfo');
    const totalRevenueWithAI = document.getElementById('totalRevenueWithAI');
    const additionalRevenue = document.getElementById('additionalRevenue');
    const estimatedMonthlyGain = document.getElementById('estimatedMonthlyGain');
    const estimatedAnnualGain = document.getElementById('estimatedAnnualGain');
    const estimatedROI = document.getElementById('estimatedROI');
    const currentAttendanceRateInfo = document.getElementById('currentAttendanceRateInfo');

    // Função para formatar valores monetários
    function formatCurrency(value) {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL',
            minimumFractionDigits: 2
        }).format(value);
    }

    // Função para calcular e atualizar os resultados
    function calculateROI() {
        // Validar entradas antes de calcular
        validateInputs();
        
        // Obter valores de entrada
        const leads = parseFloat(leadsPerMonth.value) || 0;
        const currAttendRate = parseFloat(currentAttendanceRate.value) || 0;
        const currConvRate = parseFloat(currentConversionRate.value) || 0;
        const avgTicket = parseFloat(averageTicket.value) || 0;
        const leadCost = parseFloat(costPerLead.value) || 0;
        const aiAttendRate = parseFloat(aiAttendanceRate.value) || 0;
        const aiConvRate = parseFloat(aiConversionRate.value) || 0;
        const setup = parseFloat(setupCost.value) || 0;
        const monthly = parseFloat(monthlyCost.value) || 0;

        // Cálculos do cenário atual
        const attendedLeads = leads * (currAttendRate / 100);
        const currSales = attendedLeads * (currConvRate / 100);
        const currRevenue = currSales * avgTicket;

        // Cálculos do cenário com IA
        const aiAttendedLeads = leads * (aiAttendRate / 100);
        const aiSalesValue = aiAttendedLeads * (aiConvRate / 100);
        const aiRevenue = aiSalesValue * avgTicket;

        // Cálculos de ganhos e ROI
        const additionalLeads = aiAttendedLeads - attendedLeads;
        const additionalSalesValue = aiSalesValue - currSales;
        const additionalRevenueValue = aiRevenue - currRevenue;
        const recoveredLeadsValue = additionalLeads;
        const recoveredValueAmount = recoveredLeadsValue * leadCost;
        const monthlyGain = additionalRevenueValue;
        const annualGain = monthlyGain * 12;
        const annualInvestmentValue = setup + (monthly * 12);
        const roiValue = annualGain / annualInvestmentValue;

        // Atualizar elementos de saída
        currentAttendancePercent.textContent = `${currAttendRate}%`;
        lostOpportunities.textContent = `${100 - currAttendRate}%`;
        aiAttendancePercent.textContent = `${aiAttendRate}%`;
        currentRevenue.textContent = formatCurrency(currRevenue);
        projectedRevenue.textContent = formatCurrency(aiRevenue);
        annualInvestment.textContent = formatCurrency(annualInvestmentValue);
        roiMultiplier.textContent = `${roiValue.toFixed(1)}x`;
        
        currentSales.textContent = Math.round(currSales);
        aiSales.textContent = Math.round(aiSalesValue);
        additionalSales.textContent = Math.round(additionalSalesValue);
        recoveredValue.textContent = formatCurrency(recoveredValueAmount);
        recoveredLeads.textContent = Math.round(recoveredLeadsValue);
        currentMonthlyRevenue.textContent = formatCurrency(currRevenue);
        currentSalesCalc.textContent = Math.round(currSales);
        averageTicketInfo.textContent = formatCurrency(avgTicket);
        totalRevenueWithAI.textContent = formatCurrency(aiRevenue);
        additionalRevenue.textContent = formatCurrency(additionalRevenueValue);
        estimatedMonthlyGain.textContent = formatCurrency(monthlyGain);
        estimatedAnnualGain.textContent = formatCurrency(annualGain);
        estimatedROI.textContent = `${roiValue.toFixed(1)}x`;
        currentAttendanceRateInfo.textContent = `${currAttendRate}%`;
    }

    // Adicionar event listeners para todos os inputs
    const inputs = [
        leadsPerMonth, currentAttendanceRate, currentConversionRate, 
        averageTicket, costPerLead, aiAttendanceRate, aiConversionRate, 
        setupCost, monthlyCost
    ];

    inputs.forEach(input => {
        input.addEventListener('input', calculateROI);
    });

    // Tooltips
    const infoButtons = document.querySelectorAll('.info-btn');
    const tooltip = document.getElementById('tooltip');

    infoButtons.forEach(button => {
        button.addEventListener('mouseenter', function(e) {
            const tooltipText = this.getAttribute('data-tooltip');
            tooltip.textContent = tooltipText;
            tooltip.style.opacity = '1';
            tooltip.style.visibility = 'visible';
            
            const rect = this.getBoundingClientRect();
            tooltip.style.top = `${rect.bottom + 10}px`;
            tooltip.style.left = `${rect.left - 100 + rect.width / 2}px`;
        });

        button.addEventListener('mouseleave', function() {
            tooltip.style.opacity = '0';
            tooltip.style.visibility = 'hidden';
        });
    });

    // Funcionalidade de exportação
    const exportBtn = document.getElementById('exportBtn');
    
    exportBtn.addEventListener('click', function() {
        // Mostrar menu de opções de exportação
        showExportOptions();
    });
    
    function showExportOptions() {
        // Remover menu existente se houver
        const existingMenu = document.querySelector('.export-menu');
        if (existingMenu) {
            existingMenu.remove();
            return;
        }
        
        // Criar menu de opções
        const exportMenu = document.createElement('div');
        exportMenu.className = 'export-menu';
        
        const options = [
            { id: 'txt', label: 'Texto (.txt)', icon: 'fa-file-alt' },
            { id: 'csv', label: 'CSV (.csv)', icon: 'fa-file-csv' },
            { id: 'pdf', label: 'PDF (.pdf)', icon: 'fa-file-pdf' }
        ];
        
        options.forEach(option => {
            const optionBtn = document.createElement('button');
            optionBtn.className = 'export-option';
            optionBtn.innerHTML = `<i class="fas ${option.icon}"></i> ${option.label}`;
            optionBtn.addEventListener('click', () => {
                exportReport(option.id);
                exportMenu.remove();
            });
            exportMenu.appendChild(optionBtn);
        });
        
        // Posicionar menu abaixo do botão de exportação
        const exportBtnRect = exportBtn.getBoundingClientRect();
        exportMenu.style.top = `${exportBtnRect.bottom + window.scrollY + 5}px`;
        exportMenu.style.right = `${window.innerWidth - exportBtnRect.right - 5}px`;
        
        // Adicionar menu ao documento
        document.body.appendChild(exportMenu);
        
        // Fechar menu ao clicar fora dele
        document.addEventListener('click', function closeMenu(e) {
            if (!exportMenu.contains(e.target) && e.target !== exportBtn) {
                exportMenu.remove();
                document.removeEventListener('click', closeMenu);
            }
        });
    }
    
    function exportReport(format) {
        // Obter dados para o relatório
        const leads = parseFloat(leadsPerMonth.value) || 0;
        const currAttendRate = parseFloat(currentAttendanceRate.value) || 0;
        const currConvRate = parseFloat(currentConversionRate.value) || 0;
        const avgTicket = parseFloat(averageTicket.value) || 0;
        const leadCost = parseFloat(costPerLead.value) || 0;
        const aiAttendRate = parseFloat(aiAttendanceRate.value) || 0;
        const aiConvRate = parseFloat(aiConversionRate.value) || 0;
        const setup = parseFloat(setupCost.value) || 0;
        const monthly = parseFloat(monthlyCost.value) || 0;
        
        const currSales = Math.round(leads * (currAttendRate / 100) * (currConvRate / 100));
        const aiSalesValue = Math.round(leads * (aiAttendRate / 100) * (aiConvRate / 100));
        const currRevenue = currSales * avgTicket;
        const aiRevenue = aiSalesValue * avgTicket;
        const additionalRevenueValue = aiRevenue - currRevenue;
        const annualGain = additionalRevenueValue * 12;
        const annualInvestmentValue = setup + (monthly * 12);
        const roiValue = annualGain / annualInvestmentValue;
        const dateStr = new Date().toLocaleDateString('pt-BR');
        
        let content, blob, filename;
        
        switch (format) {
            case 'txt':
                content = `
RELATÓRIO DE ROI - SOLUÇÃO DE IA
===============================

CENÁRIO ATUAL
------------
Leads por mês: ${leads}
Taxa de atendimento atual: ${currAttendRate}%
Taxa de conversão atual: ${currConvRate}%
Ticket médio: ${formatCurrency(avgTicket)}
Custo por lead: ${formatCurrency(leadCost)}

CENÁRIO COM IA
-------------
Taxa de atendimento com IA: ${aiAttendRate}%
Taxa de conversão com IA: ${aiConvRate}%

INVESTIMENTO
-----------
Custo de setup: ${formatCurrency(setup)}
Mensalidade: ${formatCurrency(monthly)}
Investimento anual: ${formatCurrency(annualInvestmentValue)}

RESULTADOS
---------
Vendas mensais atuais: ${currSales}
Vendas mensais com IA: ${aiSalesValue}
Aumento de vendas: ${aiSalesValue - currSales}

Faturamento mensal atual: ${formatCurrency(currRevenue)}
Faturamento mensal com IA: ${formatCurrency(aiRevenue)}
Ganho mensal: ${formatCurrency(additionalRevenueValue)}

Ganho anual estimado: ${formatCurrency(annualGain)}
ROI estimado: ${roiValue.toFixed(1)}x

Relatório gerado em: ${dateStr}`;
                
                blob = new Blob([content], { type: 'text/plain' });
                filename = `relatorio-roi-${dateStr.replace(/\//g, '-')}.txt`;
                break;
                
            case 'csv':
                content = `"Categoria","Descrição","Valor"
"Cenário Atual","Leads por mês","${leads}"
"Cenário Atual","Taxa de atendimento atual","${currAttendRate}%"
"Cenário Atual","Taxa de conversão atual","${currConvRate}%"
"Cenário Atual","Ticket médio","${avgTicket}"
"Cenário Atual","Custo por lead","${leadCost}"
"Cenário com IA","Taxa de atendimento com IA","${aiAttendRate}%"
"Cenário com IA","Taxa de conversão com IA","${aiConvRate}%"
"Investimento","Custo de setup","${setup}"
"Investimento","Mensalidade","${monthly}"
"Investimento","Investimento anual","${annualInvestmentValue}"
"Resultados","Vendas mensais atuais","${currSales}"
"Resultados","Vendas mensais com IA","${aiSalesValue}"
"Resultados","Aumento de vendas","${aiSalesValue - currSales}"
"Resultados","Faturamento mensal atual","${currRevenue}"
"Resultados","Faturamento mensal com IA","${aiRevenue}"
"Resultados","Ganho mensal","${additionalRevenueValue}"
"Resultados","Ganho anual estimado","${annualGain}"
"Resultados","ROI estimado","${roiValue.toFixed(1)}x"`;
                
                blob = new Blob([content], { type: 'text/csv' });
                filename = `relatorio-roi-${dateStr.replace(/\//g, '-')}.csv`;
                break;
                
            case 'pdf':
                // Para PDF, mostramos uma mensagem de feedback
                showNotification('Exportando como PDF...', 'success');
                
                // Simulação de exportação PDF (em um cenário real, usaríamos uma biblioteca como jsPDF)
                setTimeout(() => {
                    showNotification('Funcionalidade PDF disponível na versão premium', 'info');
                }, 1500);
                return;
        }
        
        // Download do arquivo
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        // Mostrar notificação de sucesso
        showNotification('Relatório exportado com sucesso!', 'success');
    }
    
    // Sistema de notificações
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
        `;
        
        document.body.appendChild(notification);
        
        // Animar entrada
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        // Remover após alguns segundos
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }

    // Calcular ROI inicial
    calculateROI();
});