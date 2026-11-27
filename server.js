
const http = require("http");

const port = process.env.PORT || 3000;
const nome = process.env.NOME_SITE || "CORRECENDO";

const servidor = http.createServer((req, res) => {
    console.log(`Acesso recebido: ${req.url}`);

    res.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8"
    });

    res.end(`<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${nome} | Seu Espaço de Corrida</title>

    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: Arial, sans-serif;
            background-color: #101010;
            color: #f5f5f5;
            line-height: 1.6;
        }

        header {
            background-color: #1a1a1a;
            padding: 22px 8%;
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 2px solid #ff6500;
        }

        header h1 {
            color: #ff6500;
            font-size: 28px;
        }

        nav a {
            color: white;
            text-decoration: none;
            margin-left: 22px;
            font-weight: bold;
        }

        nav a:hover {
            color: #ff6500;
        }

        .principal {
            padding: 85px 8%;
            background: linear-gradient(120deg, #252525, #111111);
            text-align: center;
        }

        .principal h2 {
            font-size: 42px;
            color: #ff6500;
            margin-bottom: 15px;
        }

        .principal p {
            max-width: 650px;
            margin: 0 auto 25px;
            color: #cccccc;
            font-size: 18px;
        }

        .destaque {
            display: inline-block;
            background-color: #ff6500;
            color: white;
            padding: 12px 25px;
            border-radius: 5px;
            text-decoration: none;
            font-weight: bold;
        }

        section {
            padding: 55px 8%;
        }

        section h2 {
            text-align: center;
            color: #ff6500;
            margin-bottom: 30px;
            font-size: 30px;
        }

        .treinos {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 22px;
        }

        .card {
            background-color: #202020;
            padding: 25px;
            border-radius: 10px;
            border-top: 4px solid #ff6500;
        }

        .card h3 {
            color: #ff6500;
            margin-bottom: 12px;
        }

        .card p {
            color: #cccccc;
        }

        .sobre {
            background-color: #1a1a1a;
            text-align: center;
        }

        .sobre p {
            max-width: 750px;
            margin: auto;
            color: #cccccc;
        }

        .contato {
            text-align: center;
        }

        .contato p {
            margin: 8px 0;
            color: #cccccc;
        }

        footer {
            background-color: #080808;
            text-align: center;
            padding: 20px;
            color: #999999;
            border-top: 2px solid #ff6500;
        }

        @media (max-width: 700px) {
            header {
                flex-direction: column;
                gap: 15px;
            }

            nav a {
                margin: 0 7px;
                font-size: 14px;
            }

            .principal h2 {
                font-size: 30px;
            }

            .treinos {
                grid-template-columns: 1fr;
            }
        }
    </style>
</head>

<body>

    <header>
        <h1>${nome}</h1>

        <nav>
            <a href="#inicio">Início</a>
            <a href="#treinos">Treinos</a>
            <a href="#sobre">Sobre</a>
            <a href="#contato">Contato</a>
        </nav>
    </header>

    <main>
        <div class="principal" id="inicio">
            <h2>Supere seus limites!</h2>
            <h2>Confie você pode chegar lá</h2>

            <p>
                Encontre inspiração para correr, conheça diferentes
                tipos de treinamento e descubra como evoluir a cada quilômetro.
            </p>

            <a href="#treinos" class="destaque">
                Conheça os treinos
            </a>
        </div>

        <section id="treinos">
            <h2>Conheça os tipos de treino</h2>

            <div class="treinos">

                <div class="card">
                    <h3>Corrida leve</h3>
                    <p>
                        Treinamento em ritmo confortável, ideal para
                        desenvolver a resistência e construir uma base
                        para a corrida.
                    </p>
                </div>

                <div class="card">
                    <h3>Treino intervalado</h3>
                    <p>
                        Alternância entre períodos de corrida rápida
                        e recuperação, trabalhando velocidade e
                        condicionamento físico.
                    </p>
                </div>

                <div class="card">
                    <h3>Longão</h3>
                    <p>
                        Corridas de maior distância realizadas em ritmo
                        controlado, com foco no desenvolvimento da
                        resistência.
                    </p>
                </div>

            </div>
        </section>

        <section class="sobre" id="sobre">
            <h2>Sobre o CORRECENDO</h2>

            <p>
                O CORRECENDO é um projeto desenvolvido para aproximar
                pessoas do universo da corrida. Nosso objetivo é
                apresentar informações sobre treinamento, incentivar
                hábitos saudáveis e mostrar que cada quilômetro
                representa uma nova conquista.
            </p>
        </section>

        <section class="contato" id="contato">
            <h2>Entre em contato</h2>

            <p><strong>Projeto:</strong> CORRECENDO – Seu Espaço de Corrida</p>
            <p><strong>E-mail:</strong> contato@correcendo.com.br</p>
            <p><strong>Atendimento:</strong> Segunda a sexta-feira, das 8h às 17h.</p>
        </section>
    </main>

    <footer>
        <p>© 2026 CORRECENDO - Projeto acadêmico de Computação em Nuvem para Web II.</p>
    </footer>

</body>
</html>`);
});

servidor.listen(port, () => {
    console.log(`Servidor ${nome} ativo na porta ${port}`);
});
