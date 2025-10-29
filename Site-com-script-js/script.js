// Função para controlar o menu responsivo
function toggleMenu() {
    const menu = document.getElementById('navMenu');
    if (menu.style.display === 'block') {
        menu.style.display = '';
    } else {
        menu.style.display = 'block';
    }
}

// Função para validar campos vazios
function validarCampoVazio(valor, nomeCampo) {
    if (!valor || valor.trim() === '') {
        alert(`O campo ${nomeCampo} é obrigatório.`);
        return false;
    }
    return true;
}

// Função para validar tamanho mínimo
function validarTamanhoMinimo(valor, nomeCampo, tamanhoMinimo) {
    if (valor.trim().length < tamanhoMinimo) {
        alert(`O campo ${nomeCampo} deve ter pelo menos ${tamanhoMinimo} caracteres.`);
        return false;
    }
    return true;
}

// Função para validar email
function validarEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!re.test(email)) {
        alert('Por favor, insira um email válido.');
        return false;
    }
    return true;
}

// Função para validar CPF
function validarCPF(cpf) {
    const cpfRegex = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;
    if (!cpfRegex.test(cpf)) {
        alert('CPF inválido. Use o formato 000.000.000-00.');
        return false;
    }
    return true;
}

// Função para validar telefone
function validarTelefone(telefone) {
    const telRegex = /^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$/;
    if (!telRegex.test(telefone)) {
        alert('Telefone inválido. Use o formato (00) 90000-0000.');
        return false;
    }
    return true;
}

// Função para validar data de nascimento
function validarDataNascimento(data) {
    if (!data) {
        alert('A data de nascimento é obrigatória.');
        return false;
    }

    const dataNascimento = new Date(data);
    const hoje = new Date();
    const idade = hoje.getFullYear() - dataNascimento.getFullYear();
    const mesAtual = hoje.getMonth() - dataNascimento.getMonth();
    
    if (mesAtual < 0 || (mesAtual === 0 && hoje.getDate() < dataNascimento.getDate())) {
        idade--;
    }

    if (idade < 18) {
        alert('É necessário ter pelo menos 18 anos para se cadastrar.');
        return false;
    }

    if (dataNascimento > hoje) {
        alert('Data de nascimento inválida.');
        return false;
    }

    return true;
}


// Função para formatar CPF automaticamente
function formatarCPF(input) {
    let value = input.value.replace(/\D/g, '');
    if (value.length >= 11) {
        value = value.substring(0, 11);
        value = value.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
    }
    input.value = value;
}

// Função para formatar telefone automaticamente
function formatarTelefone(input) {
    let value = input.value.replace(/\D/g, '');
    if (value.length >= 11) {
        value = value.substring(0, 11);
        value = value.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    }
    input.value = value;
}

// Inicialização quando o documento estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    // Adicionar formatação automática aos campos
    const cpfInput = document.getElementById('cpf');
    if (cpfInput) {
        cpfInput.addEventListener('input', function() {
            formatarCPF(this);
        });
    }

    const telefoneInput = document.getElementById('telefone');
    if (telefoneInput) {
        telefoneInput.addEventListener('input', function() {
            formatarTelefone(this);
        });
    }

    // Validação do formulário
    const form = document.querySelector('.cadastro-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Obter valores dos campos
            const nome = document.getElementById('nome').value;
            const email = document.getElementById('email').value.trim();
            const confirmEmail = document.getElementById('confirmEmail').value.trim();
            const cpf = document.getElementById('cpf').value.trim();
            const telefone = document.getElementById('telefone').value.trim();
            const dataNascimento = document.getElementById('nascimento').value;
            const interesses = document.getElementById('interesses').value;
            const endereco = document.getElementById('endereco').value;
            const observacoes = document.getElementById('observacoes').value;
            const consent = document.getElementById('consent').checked;

            // Validar campos obrigatórios
            if (!validarCampoVazio(nome, 'Nome')) {
                document.getElementById('nome').focus();
                return;
            }

            if (!validarTamanhoMinimo(nome, 'Nome', 3)) {
                document.getElementById('nome').focus();
                return;
            }

            if (!validarEmail(email)) {
                document.getElementById('email').focus();
                return;
            }

            // Confirmação de email
            if (email !== confirmEmail) {
                alert('Os emails não coincidem. Verifique e tente novamente.');
                document.getElementById('confirmEmail').focus();
                return;
            }

            if (!validarCPF(cpf)) {
                document.getElementById('cpf').focus();
                return;
            }

            if (!validarTelefone(telefone)) {
                document.getElementById('telefone').focus();
                return;
            }

            if (!validarDataNascimento(dataNascimento)) {
                document.getElementById('nascimento').focus();
                return;
            }

            // Validar área de interesse
            if (!validarCampoVazio(interesses, 'Áreas de Interesse')) {
                document.getElementById('interesses').focus();
                return;
            }

            // Validar endereço
            if (!validarCampoVazio(endereco, 'Endereço')) {
                document.getElementById('endereco').focus();
                return;
            }

            // Verificar consentimento
            if (!consent) {
                alert('É necessário concordar com o uso dos dados para prosseguir.');
                return;
            }

            // Se passou em todas as validações, mostrar mensagem de sucesso
            const container = document.querySelector('.signup-content');
            container.innerHTML = `
                <h2>Cadastro enviado com sucesso!</h2>
                <p>Obrigado por se cadastrar. Em breve entraremos em contato pelo email informado.</p>
                <div class="success-animation">
                    <span class="checkmark">✓</span>
                </div>
            `;
        });
    }

    // Adicionar classe active ao link do menu correspondente à página atual
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const menuLinks = document.querySelectorAll('#navMenu a');
    menuLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
});

// Adicionar smooth scroll para links internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const href = this.getAttribute('href');
        if (href !== '#') {
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});
