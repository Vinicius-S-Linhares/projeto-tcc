document.addEventListener("DOMContentLoaded", function () {
    const racas = {
        cachorro: [
            { nome: "Shih Tzu", tamanho: "Altura varia de 25 a 27cm", peso: "Peso varia de 4 a 8kg", duracaoVida: "10 a 15 anos", imagem: "imagens/Shih_Tzu.webp", info: "Focinho achatado, olhos amendoados um pouco saltados e personalidade marcante: este é o Shih Tzu! Conhecidos por serem muito companheiros, os Shih Tzus não são cães de caça ou esportistas, o propósito de suas vidas é amar e ser amado pelos seus pais humanos, servindo como um incrível cão de companhia. Sempre prontos para receber carinho, são muito dóceis e amigáveis com crianças e outros cães. Definitivamente eles são cachorros de ambientes internos e se adaptam muito bem a apartamentos por serem pequenos e não precisarem de muito espaço para se movimentar, porém, isso não exclui a necessidade de exercícios físicos regulares. Os Shih Tzus se adaptam muito bem a diferentes “tipos de tutores”, quando você quiser caminhar eles estarão ao seu lado, ou, quando quiser tirar uma soneca, também estarão, como sempre fizeram desde que surgiram." },
            
            { nome: "Border Collie",tamanho: "Altura varia de 46 a 58cm", peso: "Peso varia de 13 a 20kg", duracaoVida: "12-15 anos", imagem: "imagens/Border_Collie.webp", info: "Até quem nunca teve um border collie conhece a fama da raça. Realmente, o título de “cachorro mais inteligente do mundo” não é pouca coisa… e olha que esse nem é o único atributo impressionante dos maravilhosos collies! Sempre cheios de energia, eles são verdadeiros atletas do mundo animal e adoram bons desafios. Para os tutores que curtem pets agitados e ativos, o cachorro border collie é perfeito. Isso sem falar, é claro, na lealdade incrível que também é típica da raça. Se você está pensando em adotar um desses cães, pode se preparar para ganhar uma companhia inseparável (e muito, mas muito fofa!). Sério, não dá para ficar triste com um border collie por perto. Aliás, a gente garante que o seu dia vai ficar um pouquinho mais alegre só de ler sobre as principais características desses animais apaixonantes. " },
            
            { nome: "Golden Retriever", tamanho: "Altura varia de 51 a 61cm", peso: "Peso varia de 27 a 36kg", duracaoVida: "10-13 anos", imagem: "imagens/Golden_Retriever.jpg", info: "De origem britânica, conhecido por ser muito dócil e companheiro, o Golden Retriever é considerado por muitos o “cão dos sonhos”. Bastante inteligente, pronto para aprender truques e muitas vezes usados como cães-guia, o Golden é um cachorro ativo e que gosta de ajudar e agradar a todos (inclusive aqueles que não conhece tão bem). Adora truques e precisa de muita atenção e de tempo disponível para gastar sua energia. Ele também é um ótimo nadador e o favorito de várias famílias, algo que fez com que a sua popularidade ficasse bastante alta nas últimas décadas aqui no Brasil e no mundo." },
        
            
            {nome: "Pitbull",
                tamanho: "Altura varia de 13 a 27cm",
                peso  : "Peso varia de 10 a 35kg",
                duracaoVida: "12-16 anos",
                imagem: "imagens/pitbull.jpg",
                info: "A fama de mau não condiz em nada com essa raça que é muito apegada aos seus pais humanos e super amorosa, inclusive com estranhos, pode acreditar!\n\nApesar de o nome completo da raça ser American Pit Bull Terrier, ele é mais conhecido aqui no Brasil simplesmente por pit bull.\n\nOs ancestrais desses cães surgiram no Reino Unido no século XIX. O cruzamento de duas raças (Bulldogs e o Antigo Terrier Inglês) deram origem a uma raça que ficou conhecida como Bull-and-terrier.\n\nQueria-se criar uma raça que fosse muito forte, ágil e resistente e o Bull-and-terrier era tudo isso, além de terem um grande apego aos humanos.\n\nPor volta de 1845, esses cães foram levados para os Estados Unidos onde foram aperfeiçoados dando origem ao Pit Bull que conhecemos hoje. Por algum tempo, a raça foi usada para rinhas, mas por se tratar de algo ilegal, sua popularidade como cachorro de guarda e até de companhia foi se expandindo."
            },
            
            {nome: "Australian Cattle Dog",
                tamanho: "Altura varia de 43 a 51cm",
                peso  : "Peso varia de 15 a 20kg",
                duracaoVida: "12-14 anos",
                imagem: "imagens/Australian_Cattle_Dog.jpg",
                info: "O Australian Cattle Dog é também conhecido no Brasil como Boiadeiro Australiano ou blue heeler e é uma raça muito peculiar. Forte, inteligente, resistente e extremamente leal aos seus humanos. Sua criação teve início no XIX na Austrália, como o próprio nome diz. Nesta época, criadores de gado em terrenos australianos dispunham de cães importados da Europa para desempenharem a função de boiadeiros (que pastoreiam o gado). No entanto, esses animais não eram adaptáveis às temperaturas e aos solos da Austrália, não desempenhando a função como esperado. Foi então que começou um processo de criação de uma raça específica para a região e que se adaptasse bem ao convívio com o rebanho. Diversas foram as tentativas a fim de se chegar a uma raça exemplar. Ela tinha que se dar bem com o ambiente e ser resistente o suficiente para lidar com diferentes situações, mas ao mesmo tempo deveria ser equilibrada a fim de não assustar os demais animais. Os primeiros cruzamentos se deram entre cães que vinham da Europa, especialmente da Inglaterra, com cachorros locais. A partir daí, os cruzamentos foram feitos a fim de adaptar os pontos que ainda eram negativos. Por exemplo: essa primeira “raça” era um tanto quanto agressiva com cavalos, por isso ela foi cruzada com um Dálmata, conhecido por se dar muito bem com os equinos. Collies e Bull Terriers também entraram nessa experiência genética. Podemos dizer que foi uma verdadeira jornada para chegar até o Boiadeiro Australiano que conhecemos hoje. Em 1980 ele foi reconhecido pelo American Kennel Club como uma raça oficial e vem ganhando espaço no Brasil, especialmente em regiões onde há grandes criações de gado."
            },

            {nome: "Bernese Mountain Dog",
                tamanho: "Altura varia de 58 a 70cm",
                peso  : "Peso varia de 39 a 48kg",
                duracaoVida: "10-18 anos",
                imagem: "imagens/Bernese_Mountain_Dog.jpg",
                info: " fama de mau não condiz em nada coAm essa raça que é muito apegada aos seus pais humanos e super amorosa, inclusive com estranhos, pode acreditar!\n\nApesar de o nome completo da raça ser American Pit Bull Terrier, ele é mais conhecido aqui no Brasil simplesmente por pit bull.\n\nOs ancestrais desses cães surgiram no Reino Unido no século XIX. O cruzamento de duas raças (Bulldogs e o Antigo Terrier Inglês) deram origem a uma raça que ficou conhecida como Bull-and-terrier.\n\nQueria-se criar uma raça que fosse muito forte, ágil e resistente e o Bull-and-terrier era tudo isso, além de terem um grande apego aos humanos.\n\nPor volta de 1845, esses cães foram levados para os Estados Unidos onde foram aperfeiçoados dando origem ao Pit Bull que conhecemos hoje. Por algum tempo, a raça foi usada para rinhas, mas por se tratar de algo ilegal, sua popularidade como cachorro de guarda e até de companhia foi se expandindo."
            },

            {nome: "Dogue Alemão",
                tamanho: "Altura varia de 71 a 86cm",
                peso  : "Peso varia de 50 a 90kg",
                duracaoVida: "8-10 anos",
                imagem: "imagens/Dogue_Alemão.jpg",
                info: "De origem alemã, como seu nome já indica, o Dogue Alemão também é conhecido em alguns países por “cachorro dinamarquês”. Utilizado nos séculos anteriores como cão de caça e cão de guerra, ele continua com muitos instintos do gênero e por isso sofre com a reputação de ser um cão agressivo. Na verdade, o Dogue Alemão é um cachorro dócil e é um incrível companheiro. Eles se tornaram muito populares recentemente, apesar de todas as dificuldades que implicam em criar um cachorro de porte gigante."
            },

            {nome: "Husky Siberiano",
                tamanho: "Altura varia de 51 a 61cm",
                peso  : "Peso varia de 26 a 44kg",
                duracaoVida: "10-15 anos",
                imagem: "imagens/Husky_Siberiano.jpg",
                info:"Seu nome não deixa dúvidas: o Husky siberiano surgiu na Sibéria há cerca de dois mil anos. A criação e dispersão da raça é atribuída a uma tribo chamada Chukchi, que utilizava os cachorros para puxarem os trenós. As características físicas do Husky eram ideais para aguentar as longas distâncias, puxar objetos e também suportar o frio da Sibéria. Em 1909 William Goosak, um comerciante de peles, levou os Huskys até o Alasca para participarem da Grande Corrida do Alasca, um percurso de 657 km. Os Huskys impressionaram pelo alto desempenho e começaram a ganhar notoriedade. Mas foi em 1925 que essa raça ganhou reconhecimento mundial. Uma pequena cidade do Alasca chamada “Nome” foi assolada por uma epidemia de difteria, foram grupos de cães, principalmente de Huskys, que levaram soro e medicamentos para essa aldeia enfrentando um inverno rigoroso e acabaram por salvar a população. O episódio ficou conhecido como “Corrida do Soro de Nome” e o Husky Siberiano alcançou seu lugar de destaque. Em 1930 a raça foi reconhecida oficialmente pelo American Kennel Club."
            },

            {nome: "Komondor",
                tamanho: "Altura varia de 64 a 76cm",
                peso  : "Peso varia de 40 a 60kg",
                duracaoVida: "10-12 anos",
                imagem: "imagens/Komondor.jpg",
                info: "Independente, inteligente e altamente protetor. Essas são as principais características do Komondor, um cão que é considerado por muitos, o dono do visual mais exótico do mundo canino. Por baixo de todo aquele pelo existe um animal de grande personalidade. Esses grandalhões agem de acordo com a própria percepção e quase sempre acertam devido à surpreendente capacidade de julgar se uma pessoa tem más intenções. Originário da Hungria, seu nome significa “pertencente aos cumans”, um povo que invadiu seu país durante o século XVIII, o que pode explicar suas origens. Sua principal função, histórica e atualmente, já que ainda é usado, é ser guarda de rebanhos, vigiando ovelhas e gado bovino e os protegendo de ladrões ou predadores de quatro patas. Sua altura está na faixa entre 66 e 76 centímetros, enquanto seu peso varia entre 36 e 61 quilos."
            },

            {nome: "Griffon de Bruxelas",
                tamanho: "Altura varia de 22 a 25cm",
                peso  : "Peso varia de 3 a 5kg",
                duracaoVida: "12-15 anos",
                imagem: "imagens/Griffon_de_Bruxelas.jpg",
                info: "Os cães dessa raça de nome elegante são um dos melhores companheiros caninos, muito apegados à família, são ativos, brincalhões, obedientes e inteligentes. Propensos a latir frequentemente, devem ser treinados desde cedo caso você prefira um pouco mais de silêncio. O “cara de macaco” como é conhecido por alguns, são originários da Bélgica, onde suas habilidades de caça eram usadas para manter os estábulos livres de ratos e camundongos. Os Griffons prezam pela relação próxima e exigem atenção em grande parte do tempo, como um criança que nunca cresce."
            }

        
        ],


        gato: [
            { nome: "Burmês Europeu", tamanho: "Altura varia de 20 a 25cm", peso: "Peso varia de 3 a 6kg",duracaoVida: "16 a 18 anos", imagem: "imagens/Burmes_Europeu.jpg", info: "O Burmês Europeu compartilha grande parte de sua história com o Burmês Americano e ambos vieram do mesmo criador, um médico chamado Joseph Thompson que trouxe uma gata para os Estados Unidos vinda da Birmânia. Ele ficou tão impressionado com a beleza e a personalidade de sua gatinha que quis criar uma nova raça com essas características através do cruzamento com um Siamês. A criação de Joseph Thompson resultou em um gatinho marrom com pelagem curta e muito parecido com o Siamês. O Burmês se disseminou pela Grã-Bretanha e, por conta das características selecionadas no país e no continente da Europa, a CFA (Cat Fanciers' Association) considerou o Burmês Europeu como uma raça diferente. Essa raça pode ter variações de cores, enquanto a versão Americana não pode e muitos amantes o preferem por ter características como face e crânio mais achatados e estatura pequena." },
            
            { nome: "Siamês",tamanho: "Altura varia de 15 a 20cm", peso: "Peso varia de 2 a 6kg", duracaoVida: "15 a 20 anos", imagem: "imagens/siames.jpg", info: "O Siamês é a definição de charme e personalidade em forma de felino. Com seu corpo esguio, pelagem curta e aquele olhar marcante de olhos azuis intensos, esse gato encanta por onde passa. Mas o que realmente torna o Siamês especial vai além da aparência. Esses gatos têm uma personalidade vibrante e adoram estar no centro das atenções. Eles são extremamente sociáveis e não têm medo de expressar suas opiniões, principalmente quando se trata de vocalização. O Siamês é conhecido por sua “fala” característica, que vai do miado suave ao chamado mais intenso, sempre querendo interagir com seu tutor. Além disso, o Siamês é um gato cheio de energia e curiosidade. Precisa de estímulos diários, com brincadeiras que desafiem sua mente e corpo. Se você está procurando um amigo leal, carinhoso e que traga muito mais diversão e amor para sua rotina, o Siamês com certeza vai conquistar seu coração! Origem e história do Siamês O Siamês tem uma história fascinante que remonta aos templos antigos da Tailândia, onde a raça era altamente reverenciada. Acredita-se que esses gatos eram considerados animais sagrados, sendo cuidados pelos monarcas e até mesmo usados em cerimônias religiosas. A primeira documentação sobre os gatos Siameses apareceu no século XIV, onde foram mencionados em textos reais tailandeses, como no “Livro dos Gatos Real”, ilustrando sua presença no cotidiano da nobreza. Com o tempo, a raça foi se espalhando para o Ocidente. No final do século XIX, o Siamês chegou à Inglaterra, onde ganhou popularidade rapidamente, principalmente entre os membros da alta sociedade. Sua aparência única e personalidade ousada chamaram a atenção dos amantes de gatos em todo o mundo. No Brasil, a raça começou a ser introduzida nas décadas de 1940 e 1950, e rapidamente conquistou os corações dos gateiros brasileiros. Hoje, o Siamês é uma das raças mais populares e amadas no país, tanto por sua beleza quanto por seu temperamento cativante e sua forte ligação com seus tutores. E se nos anos 50 esse pet já fazia sucesso, imagina agora? Conheça a tendência Catcore e se apaixone ainda mais pelos felinos." },
            
            { nome: "Persa",tamanho: "Altura varia de 20 a 25cm", peso: "Peso varia de 3 a 6kg", duracaoVida: "14 anos", imagem: "imagens/Persa.jpg", info: "Gatos persas são animais muito tranquilos, que se dão bem com crianças, outros animais e apreciam ambientes calmos. Apesar de dóceis e calmos, eles também gostam de brincar e passar tempo ao lado de seus tutores - eles não exigem atenção, mas gostam de recebê-la. Para famílias mais agitadas, o gato persa pode ser considerado muito “quieto”. De olhos redondos e grandes e focinho pequeno e achatado, eles receberam esse nome por causa da região da onde vieram: a Pérsia, onde atualmente fica o Irã." },

            { nome: "Sphynx",tamanho: "Altura varia de 20 a 25cm", peso: "Peso varia de 2 a 6kg", duracaoVida: "14 anos", imagem: "imagens/sphynx.jpg", info: "Apesar de todos os cuidados diferenciados que os gatinhos Sphynx devem ter, sua saúde é muito boa, sendo então, um gato saudável e com poucos problemas de genética. Assim como qualquer animal, os cuidados básicos devem ser seguidos, como consultas regradas com o médico veterinário. O maior cuidado que a raça precisa é com a pele, que deve ter frequência de limpeza maior (com lenços umedecidos e, quinzenalmente, banhos com shampoo especial), e também, proteção contra o sol. Dermatites são muito comuns e, por este motivo, as idas ao médico veterinário devem ser imediatas caso você encontre algum tipo de ferimento no seu gatinho." },

            {nome: "Maine Coon",
                tamanho: "Altura varia de 25 a 40cm",
                peso: "Peso varia de 4 a 10kg",
                duracaoVida: "12 a 15 anos",
                imagem: "imagens/Maine_Coon.jpg",
                info: "Conhecido como o 'gigante gentil', o Maine Coon é uma das maiores raças de gato doméstico. É sociável, inteligente e gosta de interagir com humanos. Sua pelagem longa exige escovação semanal para evitar nós. Geralmente é uma raça saudável, mas pode apresentar cardiomiopatia hipertrófica, por isso check-ups veterinários são importantes."
            },

            {nome: "Ragdoll",
                tamanho: "Altura varia de 23 a 28cm",
                peso: "Peso varia de 4 a 9kg",
                duracaoVida: "13 a 18 anos",
                imagem: "imagens/ragdol.jpg",
                info: "Os gatos Ragdoll são extremamente dóceis e costumam relaxar no colo, como bonecos de pano. Possuem pelagem semi-longa e precisam de escovação regular. São sociáveis e ótimos para famílias. Tendem a desenvolver cardiomiopatia hipertrófica, então avaliações veterinárias regulares são recomendadas."
            },
            {nome: "Bengal",
                tamanho: "Altura varia de 20 a 25cm",
                peso: "Peso varia de 3 a 7kg",
                duracaoVida: "12 a 16 anos",
                imagem: "imagens/Bengal.jpg",
                info: "Com aparência selvagem, o Bengal possui energia alta e grande necessidade de estímulos. É um gato inteligente, musculoso e brincalhão. Sua pelagem curta requer pouca manutenção. Atenção especial à saúde gastrointestinal e ao enriquecimento ambiental."
            },
            {nome: "British Shorthair",
                tamanho: "Altura varia de 30 a 35cm",
                peso: "Peso varia de 4 a 8kg",
                duracaoVida: "12 a 20 anos",
                imagem: "imagens/british_shorthair.jpg",
                info: "O British Shorthair é calmo, independente e muito afetuoso. Tem corpo robusto e pelagem curta e densa, fácil de cuidar. Geralmente é saudável, mas pode ter predisposição a problemas cardíacos e obesidade, então uma dieta equilibrada e check-ups são essenciais."
            }

        ],
    };

    window.atualizarRacas = function () {
        const tipo = document.getElementById("tipo").value;
        const racaSelect = document.getElementById("raca");
        const infoDiv = document.getElementById("infoAnimal");

        racaSelect.innerHTML = '<option value="">Selecione uma raça</option>';
        infoDiv.innerHTML = "";

        if (tipo && racas[tipo]) {
            const racasOrdenadas = [...racas[tipo]].sort((a, b) => a.nome.localeCompare(b.nome));

            racasOrdenadas.forEach(raca => {
                const option = document.createElement("option");
                option.value = raca.nome;
                option.textContent = raca.nome;
                racaSelect.appendChild(option);
            });
        }
    };

    document.getElementById("raca").addEventListener("change", function () {
        const tipo = document.getElementById("tipo").value;
        const racaNome = this.value;
        const infoDiv = document.getElementById("infoAnimal");

        const racaInfo = racas[tipo]?.find(r => r.nome === racaNome);
        if (racaInfo) {
            infoDiv.innerHTML = `
                <h3>${racaInfo.nome}</h3>
                <img src="${racaInfo.imagem}" alt="Imagem de ${racaInfo.nome}">
                ${racaInfo.tamanho ? `<p><strong>Tamanho:</strong> ${racaInfo.tamanho}</p>` : ""}
                ${racaInfo.peso ? `<p><strong>Peso:</strong> ${racaInfo.peso}</p>` : ""}
                ${racaInfo.duracaoVida ? `<p><strong>Duração de Vida:</strong> ${racaInfo.duracaoVida}</p>` : ""}
                <p><strong>Informações:</strong></p>
                <p>${racaInfo.info}</p>
            `;
        } else {
            infoDiv.innerHTML = "";
        }
    });
});
