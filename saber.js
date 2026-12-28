// Saber: biblioteca de moda. Texto próprio, com tipo de confiança em cada registro. Quem aplica é o motor em app.js.
const SABER_EST = `
oldmoney|Old Money|Clássicas|Roupa boa, sem logo, que parece ter anos de casa.|Nome recente das redes para códigos antigos de elite do nordeste dos EUA e da Inglaterra rural.|creme,marinho,bege,branco,marrom|reta e bem ajustada no ombro|tricô,alfaiataria,lã,linho|blazer,camisa,trico,sueter,reta,sobretudo,mocassim|mocassim, bota de montaria|relógio fino, pérola, cinto de couro|lisa,risca|camisa por dentro da calça e suéter nos ombros|só a paleta creme com marinho|quietluxury,ivy,coastalgma|classico,minimal|grafica,neon,crocs
quietluxury|Quiet Luxury|Clássicas|O luxo está no caimento e no toque, nunca na etiqueta.|Expressão ganhou força por volta de 2023; a ideia é bem mais velha.|creme,bege,cinza,marinho,preto|limpa, com volumes suaves|lã,cetim,alfaiataria,tricô|blazer,sobretudo,pantalona,reta,trico|mocassim, bota lisa|uma peça só, sem brilho|lisa|um look inteiro em dois tons vizinhos|troque o acessório chamativo por nenhum|oldmoney,scandi|minimal,classico|grafica,paete,logo
parisian|Parisian Chic|Clássicas|Peças simples com um detalhe fora do lugar.|Construção de imprensa e cinema, mais do que retrato de quem mora em Paris.|preto,branco,marinho,vermelho,jeans|cintura no lugar e pernas longas|alfaiataria,jeans,tricô,couro|blazer,trench,camisa,listr,boina,reta,cardig|mocassim, bota curta, sapatilha|lenço, boina, batom vermelho|lisa,risca|blazer grande por cima de camiseta e jeans|desabotoe um botão a mais e dobre a manga|frenchgirl,classic|classico,minimal|neon,crocs
frenchgirl|French Girl|Clássicas|Versão mais solta e romântica do guarda-roupa francês imaginado.|Bebe da imagem de atrizes dos anos 60 e 70, com Birkin inglesa entre elas.|creme,vermelho,marinho,jeans,branco|solta em cima, cintura marcada|tricô,jeans,linho,cotelê|cardig,blusa,flare,midi,cesta,vestido|sapatilha, tênis de lona, bota|cesta, argola pequena|floral,lisa,poá|cardigã abotoado como blusa com jeans|um laço pequeno no cabelo|parisian,cottage|romantico,retro|puffer,neon
minimalchic|Minimal Chic|Clássicas|Poucas peças, corte preciso e espaço para respirar.|Herdeira do minimalismo de Helmut Lang e Jil Sander nos anos 90.|preto,branco,cinza,creme|linhas longas e limpas|alfaiataria,malha,lã|reta,decote quadrado,blazer,lisa,colete,longa|bota lisa, scarpin|um metal só|lisa|preto com branco sem mais nada|tire um acessório antes de sair|min90,scandi|minimal|estamp,babado,colorid
timeless|Timeless|Clássicas|O que já funcionava há trinta anos e continua funcionando.|Convenção editorial, sem origem única.|preto,branco,marinho,bege,jeans|proporção média, nada extremo|alfaiataria,jeans,lã|trench,blazer,camisa,reta,pret,longa|scarpin, mocassim, bota|relógio, brinco pequeno|lisa,risca|jeans escuro com camisa branca e cinto|repita a cor do sapato na bolsa|classic,oldmoney|classico,minimal|neon,pelucia
classic|Elegant Classic|Clássicas|Equilíbrio, acabamento e nenhuma pressa.|Ligada ao vestir de ocasião do meio do século XX.|preto,marinho,creme,vinho|cintura definida, joelho ou midi|alfaiataria,lã,cetim|sobretudo,acinturad,tomara,blazer,midi,vestido|scarpin, bota de salto|pérola, luva, bolsa estruturada|lisa|vestido liso com casaco do mesmo comprimento|sapato e bolsa conversando na cor|timeless,retroglam|classico,noite|crocs,moletom
scandi|Scandinavian Minimalism|Clássicas|Conforto prático com um volume ou cor inesperada.|Associada às marcas e ao street style de Copenhague e Estocolmo.|creme,cinza,azul,preto,branco|ampla e em camadas|lã,tricô,nylon,jeans|ampla,trico,capa,sobretudo,pantalona,cachecol|tênis robusto, bota rasteira|cachecol enorme|lisa,blocos|tudo neutro e um cachecol colorido|exagere só na escala de uma peça|minimalchic,gorp|minimal,street|corset,paete
min90|90s Minimalism|Clássicas|Regata, slip dress e calça reta usados como se nada fosse.|Reação ao excesso dos 80, com Calvin Klein e Prada entre os nomes centrais.|preto,cinza,branco,marrom|colada ao corpo sem apertar|cetim,malha,alfaiataria|regata,slip,decote quadrado,reta,longa,midi|sandália de tira, bota quadrada|óculos pequeno|lisa|regata preta com calça reta preta|óculos estreito e cabelo preso|minimalchic,supermodel|minimal,noite|babado,floral
tailoring|Modern Tailoring|Clássicas|Alfaiataria larga, usada com coisas de fim de semana.|Descende de Armani, que amoleceu o paletó, e das ombreiras dos 80.|cinza,preto,marrom,marinho|ombro firme, calça ampla|alfaiataria,lã|blazer,colete,pantalona,risca,pregas,alfaiat|tênis, mocassim|gravata, cinto|risca,lisa,xadrez|colete como blusa, sem nada por baixo|troque o sapato social por tênis|corporate,power|classico,minimal|babado,crocs
corporate|Corporate Chic|Clássicas|Escritório com opinião.|Ligada à entrada em massa de mulheres em cargos formais desde os 70.|marinho,cinza,preto,branco,vinho|definida e confortável de sentar|alfaiataria,lã|blazer,camisa,lapis,colete,risca,social,reta|scarpin baixo, mocassim|relógio, bolsa que cabe tudo|risca,lisa|camisa com calça de risca|uma cor profunda no lugar do branco|officesiren,power|classico|crocs,short
officesiren|Office Siren|Clássicas|Secretária de filme de 1999, óculos estreito e saia justa.|Microestética que explodiu por volta de 2023 e 2024 a partir de filmes e passarelas do fim dos 90.|preto,cinza,marrom,branco|justa, cintura baixa ou média|alfaiataria,malha,cetim|lapis,camisa,colete,justa,oculos,cardig|scarpin de bico|óculos fino|lisa,risca|cardigã justo abotoado e saia lápis|só o óculos com um look sóbrio|corporate,min90|classico,noite|puffer,crocs
mobwife|Mob Wife|Clássicas|Mais é mais: casaco enorme, preto e dourado.|Tendência do início de 2024, inspirada em filmes e séries de máfia.|preto,marrom,vermelho,vinho|casaco grande sobre base justa|couro,cetim,renda|pelucia,couro,animal,legging,justa,plataforma|bota de salto|dourado pesado, óculos grande|animal|tudo preto com o maior casaco que tiver|óculos grande já resolve|retroglam,maximal|noite,rebelde|tenis,bone
coquette|Coquette|Românticas|Laço, renda e um pouco de ironia.|Popular nas redes desde o começo dos anos 2020, com ecos do rococó e dos anos 50.|rosa,branco,creme,vermelho|justinha em cima, rodada embaixo|renda,cetim,tricô|laco,cardig,babado,minissaia,corset,peplum|sapatilha, mary jane|laço, pérola, meia|floral,poá,lisa|cardigã com laço na cintura|um laço só, com o resto seco|ballet,softgirl,darkcoquette|romantico|cargo,puffer
darkcoquette|Dark Coquette|Românticas|A mesma renda, depois da meia-noite.|Ramo da coquette com referências góticas.|preto,vinho,vermelho|corpete e saia|renda,cetim,couro|corset,renda,laco,peplum,vinho,pret|bota de cadarço, mary jane|gargantilha, cruz, meia de renda|lisa,floral|blusa vinho com preto e bota|fita preta no pescoço|romgoth,coquette|romantico,rebelde|esport,neon
ballet|Balletcore|Românticas|Roupa de ensaio que saiu para a rua.|Referência antiga na moda, renovada nas redes por volta de 2022.|rosa,creme,cinza,preto,branco|colada em cima, leve embaixo|malha,tricô,chiffon|transpass,body,legging,cardig,justa,tule|sapatilha|fita, coque|lisa|legging, cardigã curto e sapatilha|cardigã transpassado|coquette,cleangirl|romantico,esportivo|coturno,cargo
romantic|Romantic|Românticas|Tecido que mexe e detalhe perto do rosto.|Volta em ondas desde o começo do século XIX.|rosa,creme,vinho,lilas,branco|cintura marcada, manga com volume|chiffon,renda,cetim|fluid,babado,manga bufante,vestido,peplum,decote v|sandália, bota delicada|brinco pendente|floral|blusa fluida por dentro de cintura alta|um tecido fluido e o resto reto|vintagerom,cottage|romantico|cargo,crocs
softgirl|Soft Girl|Românticas|Pastel, fofura e conforto.|Cultura de internet do fim dos 2010, com diálogo com o kawaii japonês.|rosa,lilas,azul,creme,amarelo|curta e solta|tricô,moletom|cardig,moletom,colorid,saia,cropped|tênis claro|presilha, bolsa pequena|blocos,floral|cardigã colorido com saia ou short|uma presilha divertida|coquette,y2k|romantico,criativo|couro,coturno
cottage|Cottagecore|Românticas|Vida no campo, com ou sem campo.|Ganhou o nome na internet e cresceu muito em 2020.|creme,verde,marrom,rosa,branco|solta, saia longa|linho,algodão,renda,tricô|vestido,floral,croche,midi,longo,avental|bota, tamanco|cesta, lenço|floral,xadrez|vestido longo com tricô por cima|cesta no lugar da bolsa|fairy,frenchgirl|romantico,boho|nylon,neon
fairy|Fairycore|Românticas|Leve, translúcida e um pouco irreal.|Internet do começo dos 2020, com raiz na ilustração de fadas vitoriana.|lilas,verde,rosa,branco|camadas finas, barra irregular|chiffon,renda|tule,fluid,assimetric,longo,corpete|descomplicado, bota clara|brilho, asa não|floral|vestido leve com uma camada transparente|brilho pequeno perto do rosto|whimsical,cottage|romantico,boho|blazer,jeans
regency|Regencycore|Românticas|Cintura império e baile marcado no caderninho.|Cresceu com séries de época a partir de 2020; o original é o vestir de cerca de 1795 a 1820.|creme,azul,rosa,branco|cintura logo abaixo do busto|chiffon,renda,cetim|imperio,corpete,luva,vestido|sapatilha|luva, xale, pérola|floral|vestido solto com fita abaixo do busto|xale ou lenço nos ombros|princess,rococo|romantico,noite|jeans,tenis
princess|Princesscore|Românticas|Volume, brilho e entrada pela escada.|Mistura de contos ilustrados com vestido de debutante.|rosa,lilas,azul,branco|corpete e saia ampla|cetim,renda,chiffon|tomara,rodad,corpete,vestido,paete|sandália, scarpin|tiara, brinco|lisa|tomara que caia com casaco claro|brinco de festa em dia comum|regency,hyperfem|romantico,noite|cargo,moletom
dollette|Dollette|Românticas|Boneca com humor: gola, meia e cor doce.|Rótulo recente de internet, muito parecido com coquette.|rosa,branco,vermelho,creme|curta, trapézio|renda,tricô,algodão|gola,baby,babado,laco,saia|mary jane com meia|laço, meia branca|poá,floral|vestido curto com meia aparente|só a meia com sapato|coquette,mod60|romantico,retro|couro,cargo
rococo|Rococo Revival|Românticas|Ornamento como assunto principal.|Olha para a corte francesa do século XVIII e para releituras como as de Westwood.|rosa,azul,creme,verde|corset e volume no quadril|cetim,jacquard,renda|corset,jacquard,peplum,babado,laco|mule, salto de curva|gargantilha, laço|floral|peplum com calça simples|um tecido ornamentado por look|princess,maximal|romantico,criativo|nylon,esport
whimsical|Whimsical|Românticas|Detalhes que fazem sorrir.|Categoria solta, próxima da ilustração infantil.|amarelo,verde,lilas,vermelho,azul|livre|tricô,algodão|colorid,boina,croche,estamp,cardig|sapato colorido|bolsa engraçada, broche|blocos,poá,floral|cardigã colorido com boina|um acessório com humor|eclectic,arthoe|criativo,retro|social,risca
hyperfem|Hyperfeminine|Românticas|Todos os códigos femininos no volume máximo, por escolha.|Reapropriação consciente de códigos antes tratados como fúteis.|pink,rosa,vermelho,branco|curvas marcadas|cetim,renda,malha|corset,justa,babado,vestido,peplum|salto|tudo combinando|floral,lisa|peplum com calça da mesma cor|uma cor feminina dos pés à cabeça|coquette,popstar|romantico,noite|cargo,crocs
vintagerom|Vintage Romantic|Românticas|Romance com cheiro de brechó.|Soma de referências dos anos 30, 40 e 70.|vinho,creme,marrom,oliva|cintura no lugar, barra midi|chiffon,renda,cotelê|fluid,midi,transpass,renda,cardig|bota de cadarço|broche, lenço|floral,poá|blusa vinho com saia ou flare|broche na lapela|romantic,revival70|romantico,retro|nylon,neon
street|Streetwear|Urbanas|Conforto, volume e tênis como peça principal.|Nasceu entre skate, surfe e hip hop nos EUA, com peso enorme de criadores negros e de Tóquio.|preto,cinza,branco,vermelho|ampla|moletom,nylon,jeans|bomber,cargo,larga,tenis,bone,moletom,vans|tênis|boné, bolsa transversal|gráfica|bomber, calça ampla e tênis|boné com roupa arrumada|downtown,sporty|street|scarpin,renda
modeloff|Model Off Duty|Urbanas|Jaqueta boa, base básica, saída rápida.|Imagem formada por fotógrafos de rua nas semanas de moda.|preto,cinza,jeans,branco|pernas longas, casaco solto|couro,jeans,malha|regata,couro,bomber,reta,justa,pret|bota curta, tênis|óculos escuro|lisa|regata, jeans e jaqueta|óculos escuro e nenhuma joia|coolgirl,min90|minimal,street|babado,laco
downtown|Downtown Girl|Urbanas|Livro na bolsa, fone no ouvido e camadas de brechó.|Internet dos 2020 olhando para a Nova York de 1990 a 2005.|preto,vinho,marrom,cinza,oliva|em camadas|tricô,jeans,couro,cotelê|flare,cardig,longa,cachecol,coturno,jeans|coturno, tênis de lona|fone, tote, anel|lisa,xadrez,risca|manga longa, flare e cachecol|tote de pano com look escuro|indiesleaze,softgrunge|street,rebelde|scarpin,neon
cleangirl|Clean Girl|Urbanas|Cabelo preso, pele à mostra, roupa lisa.|Tendência de 2021 e 2022. Os códigos, como argola e cabelo com gel, já eram de mulheres negras e latinas.|branco,creme,bege,cinza|justa e simples|malha,tricô,linho|regata,justa,legging,lisa,argola|tênis branco, sandália|argola, óculos fino|lisa|conjunto liso com tênis branco|argola com coque|minimalchic,athleisure|minimal,esportivo|estamp,plataforma
itgirl|It Girl|Urbanas|Uma peça que todo mundo vai perguntar de onde é.|O termo ficou famoso com Clara Bow, nos anos 1920.|preto,vermelho,rosa,branco|equilíbrio com um exagero|couro,cetim,jeans|couro,peplum,plataforma,cetim,colorid|bota, salto|bolsa protagonista|lisa,animal|base preta e uma peça de conversa|a bolsa mais forte com o look mais simples|coolgirl,popstar|criativo,noite|
coolgirl|Cool Girl|Urbanas|Parece que pegou o que estava na cadeira, e deu certo.|Categoria editorial solta.|preto,jeans,cinza,branco|larga com justa|jeans,couro,malha|larga,colete,jeans,bomber,camiseta|tênis, bota|óculos, anel|lisa,gráfica|camiseta de banda com alfaiataria|meio por dentro, meio por fora|modeloff,rockchic|street,minimal|laco,babado
y2k|Y2K|Urbanas|Cintura baixa, brilho e otimismo digital.|Virada do milênio; voltou com força por volta de 2020.|pink,azul,cinza,lilas,rosa|curta em cima, baixa embaixo|jeans,cetim,nylon|cropped,minissaia,cargo,metaliz,renda,top|plataforma|bolsa baguete, óculos colorido|gráfica,animal|top justo com calça larga|óculos colorido|mcbling,popstar|criativo,esportivo|sobretudo,social
mcbling|McBling|Urbanas|Y2K com strass e conjunto de veludo.|Nome dado depois ao visual de cerca de 2003 a 2008.|pink,rosa,marrom,branco|justa|moletom,jeans,cetim|strass,veludo,logo,conjunto,cropped|plataforma, bota felpuda|dourado, bolsa com logo|gráfica,animal|conjunto de moletom com brilho|um brilho em roupa de treino|y2k,popstar|esportivo,noite|alfaiat
indiesleaze|Indie Sleaze|Urbanas|Festa com flash estourado e meia desfiada.|Nome dado nos 2020 para a noite de cerca de 2006 a 2012.|preto,cinza,vermelho,roxo|justa com casaco grande|couro,jeans,malha|legging,skinny,couro,larga,paete,listr|bota curta gasta|colar longo, óculos escuro|gráfica,risca|legging, camiseta comprida e jaqueta|jaqueta de festa em dia comum|grunge,rockchic|rebelde,noite|sapatilha,linho
sporty|Sporty Chic|Urbanas|Um elemento de quadra em look de rua.|Cruzamento antigo: Chanel já usava jérsei nos anos 1910 e 20.|branco,marinho,vermelho,cinza,verde|solta e curta|malha,nylon,moletom|polo,tenis,short,bone,bomber,corrida|tênis de corrida|boné, meia alta|risca,lisa|tênis de corrida com alfaiataria|boné com sobretudo|athleisure,tenniscore|esportivo|renda,scarpin
athleisure|Athleisure|Urbanas|Do treino ao café sem trocar.|A palavra existe desde os 70; o mercado cresceu nos 2010.|preto,cinza,branco,azul|justa com camada solta|malha,moletom,nylon|legging,top,puffer,moletom,corrida|tênis|garrafa, boné|lisa|legging com casaco bom|legging com casaco de alfaiataria|sporty,cleangirl|esportivo|scarpin,renda
blokette|Blokette|Urbanas|Camisa de time com laço.|Junção de blokecore e coquette, por volta de 2023.|branco,rosa,vermelho,azul|larga em cima, delicada embaixo|malha,renda,cetim|camisa de time,gola ringer,minissaia,laco,camiseta|tênis de futsal, sapatilha|laço, meia|gráfica,risca|camiseta esportiva com saia|laço no tênis|coquette,sporty|esportivo,romantico|social
gorp|Gorpcore|Urbanas|Roupa de trilha para pegar metrô.|O termo saiu na imprensa em 2017.|oliva,preto,cinza,laranja|ampla e funcional|nylon,moletom|puffer,fleece,corta,cargo,corrida|tênis de trilha|bolsa esportiva, gorro|lisa,blocos|puffer com calça ampla|tênis de trilha com calça social|utility,scandi|esportivo,street|renda,scarpin
utility|Utility|Urbanas|Bolso, zíper e função à vista.|Vem do uniforme militar e de trabalho.|oliva,bege,preto,marrom|reta e ampla|algodão,nylon,jeans|cargo,macac,parka,bolso,militar|bota|cinto com fivela|lisa|cor oliva com uma peça delicada|uma peça oliva no look urbano|gorp,street|street|renda,paete
denim2|Denim on Denim|Urbanas|Jeans com jeans.|Uso de trabalho e de faroeste antes de virar moda.|jeans,azul,branco|qualquer|jeans|jeans,jaqueta jeans,camisa jeans|bota, tênis|cinto marrom|lisa|mesma lavagem em cima e embaixo|separe os dois com cinto e camiseta branca|western,revival70|street,retro|cetim
darkacad|Dark Academia|Literárias|Biblioteca, outono e drama discreto.|Comunidade online desde meados dos 2010, com forte dívida com romances de campus e colégios ingleses.|marrom,preto,vinho,creme,oliva|em camadas, cintura alta|lã,cotelê,tricô,alfaiataria|blazer,colete,sobretudo,xadrez,trico,cachecol,risca,boina|mocassim, bota de cadarço|óculos, bolsa de couro|xadrez,risca|colete sobre manga longa com calça escura|cachecol e bolsa de couro|classicacad,romacad|classico,retro|neon,crocs
lightacad|Light Academia|Literárias|A mesma biblioteca com as janelas abertas.|Surgiu como par claro da dark academia.|creme,bege,branco,marrom|solta e arrumada|linho,tricô,algodão|camisa,trico,colete,reta,midi,capa|mocassim, sapatilha|caderno, óculos|xadrez,lisa|creme com bege e tricô|troque o preto por marrom|darkacad,oldmoney|classico,romantico|couro pret,neon
romacad|Romantic Academia|Literárias|Cartas, poesia e manga bufante.|Variação recente entre a dark academia e o romântico.|vinho,creme,marrom,rosa|cintura marcada, mangas|chiffon,renda,cotelê|fluid,colete,midi,cardig,peplum,renda|bota de cadarço|broche, fita|floral,risca|blusa fluida com colete por cima|fita no cabelo com alfaiataria|darkacad,vintagerom|romantico,classico|esport,neon
classicacad|Classic Academia|Literárias|Uniforme de universidade antiga.|Deriva do ivy e dos uniformes ingleses.|marinho,vinho,cinza,creme|estruturada|lã,alfaiataria,tricô|blazer,camisa,sueter,reta,xadrez|mocassim|gravata, meia|xadrez,risca|suéter sobre camisa|gola de camisa aparecendo|ivy,preppy|classico|neon,paete
arthoe|Art Academia|Literárias|Tinta na manga e cor primária.|Próxima do rótulo art hoe, criado por jovens negras na internet por volta de 2015.|amarelo,azul,vermelho,jeans|solta|jeans,cotelê,algodão|colorid,larga,macac,boina,estamp|tênis de lona|tote de museu|blocos,gráfica|uma cor primária com jeans|tote de museu|whimsical,eclectic|criativo,street|social
librarian|Librarian Chic|Literárias|Óculos, cardigã e autoridade em voz baixa.|Arquétipo de cinema e TV.|marrom,creme,cinza,vinho|midi, abotoada|tricô,lã,cotelê|cardig,lapis,midi,oculos,camisa,risca|mocassim, mary jane|óculos, corrente de óculos|xadrez,poá|cardigã fechado até em cima com óculos|óculos com armação visível|darkacad,officesiren|classico,retro|neon,cropped
bookish|Bookish Girl|Literárias|Conforto de quem perdeu a hora lendo.|Comunidades de leitura nas redes.|creme,marrom,oliva,vinho|solta|tricô,cotelê,jeans|cardig,trico,larga,longa,cachecol|tênis de lona, bota|tote, óculos|lisa,xadrez|tricô grande com jeans|livro à mostra na bolsa|downtown,librarian|romantico,minimal|paete
literary|Literary Chic|Literárias|Preto de lançamento de livro.|Imagem de escritoras fotografadas no século XX.|preto,creme,cinza,marrom|reta, gola alta|lã,alfaiataria,tricô|gola alta,longa,blazer,pantalona,sobretudo,colete|mocassim, bota|uma joia de prata|lisa|preto com preto em texturas diferentes|gola alta com calça ampla|parisian,darkacad|minimal,classico|neon,cropped
grunge|Grunge|Alternativas|Camadas de brechó e zero esforço aparente.|Cena de Seattle do fim dos 80 e começo dos 90; Marc Jacobs levou à passarela na Perry Ellis em 1992.|preto,cinza,vermelho,marrom|larga|jeans,malha,couro|xadrez,larga,coturno,jeans,moletom,slip|coturno, tênis de lona|gargantilha, gorro|xadrez,gráfica|vestido com camiseta e coturno|camisa xadrez na cintura|softgrunge,punk|rebelde,street|scarpin,linho
softgrunge|Soft Grunge|Alternativas|Grunge com saia e delineador.|Tumblr dos anos 2010.|preto,vinho,roxo,cinza|curta com casaco grande|jeans,renda,couro|coturno,saia,vinho,larga,short,plataforma|coturno|gargantilha, meia|floral,xadrez|short xadrez com meia e bota|coturno com roupa delicada|grunge,downtown|rebelde,romantico|social
punk|Punk|Alternativas|Roupa como protesto: rasga, prende e escreve.|Londres e Nova York nos anos 70; Westwood e McLaren vestiram parte da cena inglesa.|preto,vermelho,branco|justa e rasgada|couro,jeans|couro,tartan,xadrez,rebite,alfinete,corrente,coturno|coturno|alfinete, rebite, corrente|xadrez,gráfica|xadrez vermelho com preto e bota|um alfinete na lapela|goth,rockchic|rebelde|linho,pastel
goth|Goth|Alternativas|Preto com história, renda e prata.|Subcultura musical pós-punk inglesa do fim dos 70 e começo dos 80.|preto,vinho,roxo,cinza|longa ou espartilhada|couro,renda,cotelê,cetim|pret,corset,longa,coturno,renda,plataforma,veludo|bota de plataforma|prata, cruz, piercing|lisa|preto total com três texturas|prata em quantidade com roupa preta|romgoth,punk|rebelde,noite|linho,colorid
romgoth|Romantic Goth|Alternativas|O vampiro que lê poesia.|Vertente que bebe do luto vitoriano.|preto,vinho,creme|manga ampla, cintura marcada|cotelê,renda,chiffon,cetim|fluid,vinho,peplum,longo,capa,renda,colete|bota de cadarço|camafeu, prata, luva|lisa,floral|blusa vinho com preto e capa|cor de vinho perto do rosto|goth,darkcoquette|romantico,rebelde|esport,crocs
whimsigoth|Whimsigoth|Alternativas|Bruxa boa dos anos 90.|Nome dado depois a um visual de filmes e séries de cerca de 1990 a 2000.|roxo,vinho,marrom,preto,verde|longa e solta|cotelê,chiffon,renda|veludo,longo,flare,fluid,croche|bota|sol e lua, anel, xale|floral|flare com blusa fluida escura|colar longo com pingente|romgoth,boho|boho,rebelde|esport,social
rockchic|Rock Chic|Alternativas|Couro, preto e cabelo de ontem.|Palco e bastidor desde os 60 e 70.|preto,cinza,vermelho,branco|justa embaixo, casaco curto|couro,jeans,malha|couro,skinny,legging,bota,camiseta,corrente|bota de salto, coturno|prata, óculos escuro|gráfica,animal|legging, camiseta e bota|corrente no lugar do colar|punk,modeloff|rebelde,noite|linho,babado
boho|Boho Chic|Alternativas|Franja, bordado e barra que arrasta.|Contracultura dos 60 e 70, retomada por volta de 2004 e outra vez em 2024.|marrom,creme,laranja,turquesa,oliva|longa e solta|chiffon,couro,linho|flare,longo,croche,franja,fluid,bata,camurca|bota, sandália rasteira|cinto largo, colares|floral|flare com blusa fluida e cinto|camurça ou franja em uma peça|revival70,western|boho,romantico|social,puffer
maximal|Maximalism|Alternativas|Cor, estampa e joia ao mesmo tempo.|Existe em muitas culturas; na moda ocidental volta contra cada onda minimalista.|vermelho,amarelo,pink,azul,laranja,verde|qualquer, em camadas|jacquard,cetim,pelo|colorid,estamp,xadrez,peplum,paete,laranja|o mais forte|muitos|blocos,floral,animal,xadrez|duas estampas que dividem uma cor|empilhe acessórios numa base lisa|eclectic,rococo|criativo|
eclectic|Eclectic|Alternativas|Mistura de épocas com um fio condutor.|Sem origem única.|vermelho,marrom,azul,amarelo,creme|contraste de volumes|misto|colorid,boina,flare,colete,xadrez,vintage|inesperado|de lugares diferentes|blocos,xadrez,floral|una as épocas repetindo uma cor|um acessório de outra década|maximal,arthoe|criativo,retro|
avant|Avant-garde|Alternativas|A roupa questiona o corpo.|Paris do começo dos 80 com Kawakubo e Yamamoto é o marco mais citado.|preto,branco,cinza|assimétrica, volume fora do lugar|lã,nylon|assimetric,ampla,capa,pret,peplum|bota pesada|escultural|lisa|preto com volumes fora do comum|abotoe uma peça errado de propósito|decon,minimalchic|criativo,minimal|floral
decon|Deconstructed|Alternativas|Costura à mostra e peça remontada.|Ligada a Margiela e à Bélgica do fim dos 80.|preto,branco,cinza,bege|aberta e irregular|alfaiataria,jeans|assimetric,colete,larga,recorte|bota|nenhum|lisa,risca|use a peça ao contrário ou meio aberta|deixe a barra da camisa aparecer|avant,tailoring|criativo,rebelde|babado
clueless|Patricinha anos 90|Preppy|Conjunto coordenado, xadrez e resposta pronta.|Filme de 1995, figurino de Mona May.|amarelo,branco,rosa,azul,vermelho|curta, com terceira peça|lã,tricô|xadrez,cardig,colete,minissaia,saia,blazer|mary jane, bota|meia alta, bolsa pequena|xadrez|xadrez com tricô da mesma cor|repita a cor do xadrez no acessório|preppy,girl90|classico,retro|coturno,moletom
preppy|Preppy|Preppy|Clube, colégio e cor em bloco.|Escolas preparatórias dos EUA.|marinho,verde,rosa,branco,vermelho|arrumada, curta|tricô,algodão,alfaiataria|polo,cardig,sueter,blazer,saia,xadrez|mocassim, mocassim náutico|tiara, pérola|xadrez,risca|cardigã nos ombros|gola aparecendo no tricô|ivy,clueless|classico|coturno,cargo
ivy|Ivy League|Preppy|Campus americano dos anos 50 e 60.|Universidades do nordeste dos EUA; fotografado e canonizado no Japão em 1965 no livro Take Ivy.|marinho,cinza,creme,vinho|reta|lã,algodão,alfaiataria|blazer,camisa,sueter,reta,sobretudo|mocassim|gravata, cinto|risca,xadrez|blazer com jeans e mocassim|meia branca com mocassim|classicacad,preppy|classico|neon,paete
collegiate|Collegiate|Preppy|Letra no peito e jaqueta de time.|Uniforme esportivo universitário.|vinho,marinho,branco,cinza,amarelo|solta|moletom,malha,lã|letra,faculdade,moletom,bomber,camiseta,gola ringer|tênis|boné|gráfica|camiseta da faculdade com alfaiataria|camiseta de faculdade por dentro da calça|ivy,sporty|esportivo,street|scarpin
tenniscore|Tenniscore|Preppy|Branco, prega e café depois do jogo.|Voltou forte por volta de 2022 a 2024.|branco,verde,marinho,creme|curta e pregueada|malha,tricô|polo,pliss,saia,short,colete,tricot|tênis branco|viseira, munhequeira|risca,lisa|short com tricô branco|suéter de tricô nos ombros|preppy,sporty|esportivo,classico|coturno
mod60|60s Mod|Preppy|Geometria, barra curta e olho marcado.|Londres dos anos 60, com Mary Quant entre os nomes centrais.|branco,preto,amarelo,laranja,vermelho|trapézio|lã,malha|trapezio,mini,bota,gola,geometric|bota branca, mary jane|brinco geométrico|blocos,poá,risca|vestido curto com bota|gola pequena e brinco redondo|dollette,min90|retro,minimal|flare,renda
revival70|70s Revival|Preppy|Flare, tom terroso e cabelo solto.|Década de Saint Laurent, Halston e Diane von Furstenberg.|marrom,laranja,amarelo,vinho,creme|justa em cima, aberta embaixo|cotelê,couro,malha|flare,colete,fluid,transpass,plataforma,longo|plataforma, bota|lenço, óculos grande|floral,risca|flare com blusa justa e plataforma|flare com qualquer coisa simples|boho,vintagerom|retro,boho|puffer
power|80s Power Dressing|Preppy|O ombro chega antes.|Mugler, Armani e Montana, com mulheres subindo no mundo corporativo.|vermelho,preto,azul,branco,roxo|ombro largo, cintura fina|alfaiataria,couro|blazer,ombr,peplum,cinto,acinturad|scarpin|brinco grande|lisa,risca|casaco estruturado com cinto|brinco grande com blazer|corporate,retroglam|classico,noite|moletom
supermodel|90s Supermodel|Preppy|Simples, caro e com pernas.|Linda, Naomi, Cindy, Christy e a passarela da Versace em 1991.|preto,branco,vermelho,jeans|justa, cintura alta|jeans,couro,cetim|body,jeans,couro,slip,decote quadrado,tomara|scarpin, bota|argola|lisa,animal|top quadrado com jeans reto|argola e cabelo com volume|min90,modeloff|minimal,noite|babado
girl90|90s Girl Next Door|Preppy|Sitcom, café e cardigã.|Figurino de séries dos anos 90.|jeans,vermelho,marrom,branco,oliva|cintura alta, camiseta justa|jeans,tricô,malha|cardig,jeans,camiseta,saia,macac,colete,xadrez|mary jane, tênis|presilha|xadrez,floral,lisa|camiseta justa, jeans e cardigã|cardigã curto|clueless,grunge|retro,minimal|paete
popstar|2000s Popstar|Preppy|Entrevista na TV em 2002.|Clipes e tapetes vermelhos do começo dos 2000.|pink,azul,branco,cinza|baixa e curta|jeans,cetim,couro|cropped,cargo,metaliz,top,paete,cinto|plataforma, bota de bico|cinto largo, óculos degradê|gráfica|top com cargo e brilho|cinto por cima da blusa|y2k,mcbling|noite,criativo|social,sobretudo
retroglam|Retro Glam|Preppy|Hollywood em preto e branco com batom.|Estúdios dos anos 30 a 50.|preto,vermelho,branco,vinho|cintura marcada|cetim,lã|tomara,vestido,acinturad,luva,midi|scarpin, bota de salto|luva, brinco, óculos gatinho|poá,lisa|vestido preto com casaco acinturado|batom e brinco com look preto|classic,italian|noite,retro|crocs,moletom
coastalgma|Coastal Grandmother|Sazonais|Casa na praia, vinho branco e linho.|Nome criado no TikTok em 2022, olhando filmes de Nancy Meyers.|branco,creme,azul,bege|solta|linho,tricô|linho,camisa,ampla,trico,branc|sandália rasteira|chapéu, cesta|risca,lisa|camisa ampla clara com calça clara|tricô nos ombros|oldmoney,mediter|minimal,classico|pret,couro
coastalcowgirl|Coastal Cowgirl|Sazonais|Bota na areia.|Tendência de verão de 2023.|branco,jeans,marrom,creme|curta e leve|jeans,linho,couro|short,jeans,camisa,bota,croche|bota de caubói|chapéu, concha|lisa|camisa branca, short e bota|bota com vestido leve|western,resort|boho|puffer
mediter|Mediterranean Summer|Sazonais|Sal na pele e vestido que não aperta.|Imagem de viagem, muito fotografada.|branco,azul,amarelo,laranja|solta, alça|linho,algodão|vestido,laranja,alca,linho,fluid|sandália rasteira|cesta, lenço, ouro|floral,lisa|vestido laranja com sandália|lenço na cabeça|italian,resort|romantico,boho|lã,pret
eurosummer|European Summer|Sazonais|Passeio, sorvete e tênis que aguenta pedra.|Rótulo de viagem das redes.|branco,creme,azul,vermelho|leve e curta|linho,algodão,malha|short,regata,vestido,camisa,midi|tênis branco, sapatilha|óculos, bolsa de ombro|risca,lisa|regata com saia ou short claro|camisa aberta por cima|mediter,frenchgirl|minimal|couro,puffer
resort|Resortwear|Sazonais|Roupa de quem trocou o fuso.|Coleções cruise dos anos 1920 e 30 em diante.|turquesa,branco,laranja,pink,verde|ampla|linho,chiffon|kimono,fluid,short,longo,turquesa|rasteira|chapéu, brinco grande|floral|short colorido com camisa solta|brinco grande com roupa de banho|tropical,mediter|boho|lã
italian|Italian Glamour|Sazonais|Curva, óculos escuro e lambreta.|Cinema italiano do pós-guerra aos 60.|preto,branco,vermelho,creme|cintura marcada, colo|algodão,cetim,renda|tomara,vestido,midi,decote,justa|sandália de salto|óculos grande, lenço|poá,lisa|vestido preto com lenço|lenço no cabelo e óculos|retroglam,mediter|noite,retro|moletom,crocs
tropical|Tropical Chic|Sazonais|Cor cheia, tecido que respira e corpo livre.|No Brasil dialoga com Tropicália, chita e moda praia, que têm história própria.|verde,amarelo,laranja,turquesa,rosa|solta|linho,algodão,chiffon|colorid,estamp,croche,laranja,short,fluid|rasteira|semente, madeira, brinco grande|floral,blocos|uma cor quente com verde|acessório de fibra natural|resort,boho|criativo,boho|lã,puffer
apres|Après-ski|Sazonais|Chocolate quente com botas enormes.|Estações de esqui europeias dos 50 e 60.|branco,creme,vermelho,marinho,preto|volume em cima, justa embaixo|tricô,nylon,lã|puffer,legging,trico,capa,cachecol|bota forrada|gorro, óculos|blocos,lisa|puffer com legging e tricô|gorro com casaco bom|scandi,athleisure|esportivo,classico|sandalia,chiffon
western|Western|Sazonais|Fivela, bota e jeans.|Vaqueiros mexicanos, indígenas e negros estão na origem, bem antes de Hollywood.|jeans,marrom,creme,preto|reta ou flare|jeans,couro|jeans,camurca,franja,bota,flare,camisa|bota de caubói|cinto com fivela, chapéu|lisa,xadrez|flare com bota e cinto|cinto com fivela|country,denim2|boho,retro|social
country|Country Chic|Sazonais|Campo inglês: cera, lã e barro.|Roupa de caça e de criação do Reino Unido.|oliva,marrom,creme,marinho|prática|lã,cotelê,tricô|trico,capa,oliva,xadrez,colete,sobretudo|galocha, bota de montaria|lenço|xadrez|casaco acinturado com bota|lenço de seda com casaco pesado|oldmoney,western|classico|paete,neon`;

// módulo|confiança|título|texto|limite ou exceção|fonte|palavras para busca
const SABER_NOTAS = `
cor|ciencia|Combinar no meio do caminho|Num estudo com desenhos de looks, os mais bem avaliados não eram nem todos iguais nem todos brigando: ficavam no meio. Vale como apoio para coordenar duas peças e deixar uma terceira diferente.|Amostra de internet, paletas pequenas, uma cultura só.|gray2014|combina coordenar igual matchy contraste
cor|tecnico|Matiz, valor e croma|Matiz é o nome da cor, valor é claro ou escuro, croma é o quanto ela é viva. Quando duas cores brigam, quase sempre dá para resolver mudando o valor ou o croma e mantendo o matiz.|A foto do celular altera os três.||matiz saturacao luminosidade tom
cor|tecnico|Contraste simultâneo|A mesma cor muda de cara conforme a vizinha: cinza ao lado de vermelho puxa para o esverdeado. Por isso uma blusa parece outra com a calça certa.|O efeito depende da área e da luz.|albers|vizinha fundo contraste percepcao
cor|convencao|Proporção 60, 30 e 10|Uma cor manda, outra apoia e a terceira aparece pouco. É atalho de decoração que serve bem para look com três cores.|Color blocking quebra essa conta de propósito.||proporcao distribuicao tres cores
cor|convencao|Eco|Repetir uma cor pequena longe dela mesma, como bolsa e blusa, faz a escolha parecer pensada.|Repetir mais de três vezes vira uniforme.||repetir eco bolsa sapato
cor|convencao|Neutro quente com neutro frio|Creme com cinza ou marrom com marinho funcionam quando a diferença é visível. Quase igual parece erro.|Uma peça que contenha os dois tons costura tudo.||neutro bege cinza marrom
cor|convencao|Cor de transição|Entre duas cores fortes, uma terceira que tenha um pouco de cada acalma: vinho entre vermelho e roxo.|Neutra também serve, com menos graça.||transicao ponte
cor|tecnico|Luz muda tudo|Lâmpada quente amarela o branco e apaga o azul; luz do dia nublado esfria. Marinho e preto se separam melhor perto da janela.|Confira na luz do lugar para onde vai.||luz iluminacao marinho preto
cor|convencao|Cor em textura|Brilho clareia e intensifica, veludo e lã aprofundam. Dois pretos de tecidos diferentes nunca são o mesmo preto.|||textura brilho veludo preto
cor|editorial|Emoção da cor tem CEP|Branco é noiva em um lugar e luto em outro. Dá para falar de associações frequentes, nunca de significado fixo.|Desconfie de lista que promete efeito garantido.||psicologia significado cultura
coloracao|ciencia|O que os estudos acharam|Em 2021, observadores preferiram azuis para rostos claros e laranjas e vermelhos para rostos mais bronzeados. Em 2023, o mesmo grupo separou os fatores e viu que a cor dos olhos pesava, e a da pele quase nada.|Rostos de mulheres brancas, em tela. Não valida nenhum sistema de cartelas.|perrett2021,perrett2023|cartela pele olhos evidencia estacao
coloracao|metodo|Quatro, doze ou dezesseis|A ideia de estações se popularizou com Carole Jackson em 1980. Escolas posteriores dividiram cada estação pela característica dominante: claro, escuro, quente, frio, suave ou brilhante.|Nomes e critérios mudam entre escolas; duas consultoras podem discordar.|jackson|estacao metodo doze dezesseis
coloracao|convencao|Longe do rosto, liberdade|O efeito de uma cor sobre a pele acontece perto do rosto. Cor fora da cartela em calça, sapato ou bolsa muda muito pouco.|Se você ama a cor, o critério é seu.||fora da cartela calca sapato
coloracao|convencao|Três jeitos de usar cor proibida|Ponha uma cor sua entre ela e o rosto, escolha versão mais escura ou mais clara, ou repita no batom.|||fora da cartela truque lenco
coloracao|tecnico|Selfie não fecha cartela|Balanço de branco, filtro, parede colorida e maquiagem mudam a leitura. A foto serve para levantar hipótese.|Análise com tecidos, ao vivo e em luz neutra, é outra coisa.||selfie foto analise
proporcao|ciencia|Listra horizontal não engorda|Testes com a ilusão de Helmholtz mostram o contrário do ditado: listras horizontais tendem a parecer mais estreitas que as verticais.|O efeito é pequeno, varia de pessoa para pessoa e pode sumir ou inverter.|thompson2011,koutsoumpis2021|listra horizontal vertical emagrece
proporcao|ciencia|Roupa escura parece menor|O mesmo grupo de testes achou que tecido mais escuro reduz um pouco a largura percebida, ainda mais em fundo escuro.|Parecer menor é um objetivo possível, não uma obrigação.|koutsoumpis2021|preto escuro largura
proporcao|convencao|Terços no lugar de metades|Dividir o look em um terço e dois terços costuma ser mais interessante do que cortar no meio. Blusa para dentro ou cropped com cintura alta fazem isso.|Metade com metade é linguagem dos anos 20 e do avant-garde.||tercos cintura cropped comprimento
proporcao|convencao|Linha contínua|Calça, meia e sapato na mesma cor criam uma linha sem corte. Serve para quem quer alongar.|Cortar a linha com sapato claro também é escolha boa.||alongar linha sapato petite baixa
proporcao|convencao|Barra da calça|A barra larga pede salto ou bainha até quase o chão; a reta aceita mostrar o tornozelo.|Quem tem até 1,60 m costuma precisar de bainha em calça comprada pronta.||barra bainha arrasta flare petite
proporcao|convencao|Volume pede contrapeso|Ampla em cima com justa embaixo, ou o contrário. Ampla com ampla funciona se a cintura ou o tornozelo aparecer.|Oversized completo é escolha válida de estilo.||volume oversized ampla justa
proporcao|convencao|Busto e abotoamento|Se a camisa abre no busto, compre pelo busto e ajuste a cintura. Decote V, transpassado e malha com elastano acomodam melhor.|Caimento se resolve na costureira, não no corpo.||busto camisa decote
proporcao|convencao|Conforto na barriga|Cós alto e macio, prega frontal, tecido com peso e peça que passa sem grudar evitam aperto ao sentar.|Compressão nunca é requisito.||barriga cos conforto estomago
proporcao|metodo|Ampulheta, triângulo e companhia|As cinco silhuetas clássicas comparam ombro, cintura e quadril. Servem como vocabulário rápido para prever onde o tecido vai puxar.|Descrevem contorno, não valor. Muita gente fica entre duas, e o app não pede a sua.||silhueta corpo ampulheta triangulo oval retangulo
proporcao|convencao|Destacar a cintura|Cinto, peplum, transpasse, casaco acinturado ou blusa para dentro.|||cintura cinto peplum
proporcao|convencao|Destacar os ombros|Ombro estruturado, manga bufante, gola canoa ou alça larga.|||ombro manga blazer
semiotica|ciencia|Roupa muda quem veste?|O experimento famoso do jaleco, de 2012, não se repetiu num teste maior em 2019. Uma revisão de 2023 com 40 estudos ficou mais confiante nos trabalhos posteriores a 2015.|A ideia segue de pé, com efeitos menores e mais dependentes do significado para cada pessoa.|adam2012,burns2019,horton2023|psicologia confianca autoestima
semiotica|editorial|Roupa como linguagem|Barthes mostrou que a moda vive também do texto escrito sobre ela; Lurie comparou roupa a vocabulário; Barnard lembrou que quem olha também produz o sentido.|A metáfora tem limite: roupa não tem gramática que todo mundo leia igual.|barthes,lurie,barnard|significado linguagem comunicacao
semiotica|convencao|Formalidade em camadas|Sobe com estrutura, liso, escuro e sapato fechado. Desce com malha, estampa, tênis e pele.|Cada ambiente tem régua própria. Olhe quem já está lá.||formal dress code escritorio
historia|historia|Anos 1920|Cintura cai para o quadril, a barra sobe e o corpete perde espaço. Art déco traz geometria e brilho bordado.|A imagem de franja o tempo todo é fantasia posterior.|fit|1920 flapper deco
historia|historia|Anos 1930|O corte enviesado de Vionnet faz o tecido escorrer pelo corpo; o cinema vende cetim e costas nuas em plena crise.||fit|1930 vies hollywood
historia|historia|Anos 1940|Racionamento encurta e seca a roupa: ombro marcado, saia reta, pouco tecido.||fit|1940 guerra alfaiataria
historia|historia|Anos 1950|Em fevereiro de 1947 Dior apresenta a linha que a imprensa chama de New Look: cintura fina e muita saia. Domina a década seguinte.|Balenciaga caminhava na direção oposta, soltando a cintura.|fit,va|1950 new look dior
historia|historia|Anos 1960|Minissaia, trapézio, plástico e juventude como público. Quant em Londres, Courrèges em Paris.|A autoria da minissaia é disputada.|va|1960 mod minissaia
historia|historia|Anos 1970|Flare, disco, brechó, bordado e o vestido envelope de Diane von Furstenberg, de 1974. No fim da década, o punk rasga tudo.||fit|1970 boemia disco punk
historia|historia|Anos 1980|Ombreira, cor e logotipo. No mesmo período, japoneses em Paris mostram preto, furo e assimetria.||fit|1980 power ombreira
historia|historia|Anos 1990|Minimalismo, grunge e supermodelos convivem. O slip dress sai do quarto.||fit|1990 grunge minimalismo
historia|historia|Anos 2000|Cintura baixa, brilho, logomania e o começo do fast fashion como o conhecemos.|||2000 y2k
historia|historia|Anos 2010|Rede social vira vitrine; tênis e legging entram em qualquer lugar; streetwear encontra o luxo.|||2010 streetwear athleisure
historia|editorial|Anos 2020|Microestéticas com nome nascem e somem em meses, enquanto décadas anteriores voltam todas juntas.|Ainda estamos dentro; é cedo para resumir.||2020 microtendencia
historia|historia|Brasil: Zuzu Angel|Usou chita, renda e temas brasileiros e, em 1971, levou a Nova York uma coleção que denunciava a ditadura depois do desaparecimento do filho, Stuart.||zuzu|brasil zuzu angel protesto chita
historia|historia|Brasil: feira e fibra|A Fenit, criada em São Paulo em 1958, e os desfiles da Rhodia aproximaram indústria, música e artistas plásticos. Parte dessas roupas está no MASP.||masp|brasil fenit rhodia masp dener
historia|editorial|Brasil: chita, renda e praia|Chita, renda renascença, crochê, bordado e moda praia são repertório próprio, com autoras regionais que raramente aparecem no crédito.|Prefira comprar de quem faz e cite a origem.||brasil chita renda croche praia
historia|historia|África: wax e autoria|O tecido wax tem história colonial entre Java, Holanda e África Ocidental, e foi apropriado e ressignificado por comerciantes e clientes africanas. Ankara, kente, bogolan e adire são coisas diferentes.|Kente e adire têm usos e donos culturais; pergunte antes de fantasiar.||africa wax kente ankara
historia|historia|Japão|O quimono organiza a roupa por retângulos e camadas, não por curvas. Essa lógica aparece em Miyake, Yamamoto e Kawakubo.|Quimono tem regras de uso próprias.|kci|japao quimono miyake kawakubo
historia|historia|Índia, China e mundo andino|Sári é tecido sem corte; qipao moderno nasce na Xangai dos anos 1920; a tecelagem andina codifica comunidade e lugar.|Cada um tem contexto de cerimônia e de dia a dia.||india china andes sari qipao
estilistas|historia|Chanel|Levou jérsei, tweed e conforto do vestuário esportivo e masculino para a roupa feminina cara.|Biografia controversa, com colaboração na guerra documentada.|met|chanel tweed pretinho
estilistas|historia|Dior e Givenchy|Dior desenhou arquitetura com cintura; Givenchy limpou a linha e vestiu Audrey Hepburn.||met|dior givenchy hepburn
estilistas|historia|Balenciaga|Mestre do corte: afastou o tecido do corpo com saco, túnica e balão.||va|balenciaga volume
estilistas|historia|Saint Laurent|Smoking feminino em 1966, safári, transparência e arte na roupa.||met|saint laurent smoking
estilistas|historia|Westwood e McQueen|Westwood puxou história e punk para o mesmo corset; McQueen juntou alfaiataria de Savile Row com teatro sombrio.||va|westwood mcqueen punk gotico
estilistas|historia|Prada e Miu Miu|Miuccia Prada fez do gosto duvidoso uma ferramenta: cor estranha, náilon e saia de senhora.|||prada feio nylon
estilistas|historia|Lang, Sander e Philo|Três jeitos de minimalismo: técnico, puro e, com Philo na Céline, prático para mulher adulta.|||minimalismo philo celine
estilistas|historia|Kawakubo, Yamamoto e Miyake|Preto, assimetria e plissado como ideia, não como enfeite.||kci|avantgarde japao
estilistas|historia|Margiela|Mostrou o avesso: costura, etiqueta em branco e peça refeita.|||margiela desconstrucao
estilistas|historia|Versace, Gaultier, Ford e Jacobs|Sensualidade como espetáculo, corset como roupa de cima, glamour de fim dos 90 e grunge de passarela.|||versace gaultier ford jacobs
estilistas|historia|Armani e Lauren|Armani tirou o enchimento do paletó; Lauren vendeu um mundo inteiro com cavalo e biblioteca.|||armani lauren alfaiataria
tecidos|tecnico|Fibra não é tecido|Algodão, seda e poliéster são fibras; cetim, sarja e malha são jeitos de construir. Existe cetim de poliéster e de seda.|Foto não mostra composição. Leia a etiqueta.||fibra tecido cetim composicao
cuidado|tecnico|Menos lavagem|Arejar, escovar e limpar a mancha estende a vida da peça. Lavar do avesso, em água fria e secar à sombra protege cor e elastano.|Suor e peça íntima pedem lavagem.||lavar conservar elastano
cuidado|tecnico|Tricô deitado|Tricô pendurado cria bico no ombro e estica. Dobre, ou dobre sobre o cabide pela metade.|||trico cabide guardar
consumo|tecnico|Custo por uso|Preço dividido pelas vezes que saiu do armário. Uma peça de 200 usada 40 vezes sai por 5.|Peça de festa e memória não precisam se pagar assim.||preco custo uso
consumo|convencao|Três looks antes de pagar|Se não vêm três looks com o que você já tem, espere um dia.|Vale quebrar por algo que você procura há meses.||comprar compra impulso
consumo|editorial|Compra aspiracional|Às vezes a gente compra a vida e não a roupa. Vale perguntar para qual dia real aquela peça vai.|Aspirar também é jeito de mudar. Teste uma peça antes de trocar tudo.||aspiracional nunca uso coragem
psicologia|editorial|Muita roupa, nada para vestir|Quase sempre faltam conexões, não peças. Uma terceira peça ou um sapato que converse com cinco itens rende mais do que outra blusa.|||nada para vestir conexao
psicologia|editorial|Linda, mas não sou eu|Use primeiro em casa, depois num dia curto, com o resto do look bem conhecido. Uma novidade por vez.|Se depois de três tentativas ainda incomodar, deixe ir.||coragem nao sou eu inseguranca
psicologia|editorial|Mudar de estilo|Escolha uma palavra, uma peça e um mês. Guarde fotos. Mudança grande feita de uma vez costuma voltar para a loja.|||mudar estilo comecar
psicologia|editorial|Repetir é repertório|Repetir look é ter linguagem. Troque um elemento e registre o que mudou.|||repetir look
contexto|convencao|Vestir em cebola|Base que respira, meio que aquece, fora que corta vento. Serve para manhã fria e tarde quente.|||camadas frio temperatura
contexto|convencao|Vai chover|Barra curta ou dentro da bota, sola que não escorrega, camurça e seda em casa.|||chuva bota camurca
contexto|convencao|Do trabalho ao encontro|Vá com a base da noite e use a peça séria por cima. Na bolsa, troque só acessório e batom.|||trabalho encontro transicao
contexto|convencao|Dia de andar muito|Sapato já amaciado decide o look. Monte de baixo para cima.|||andar caminhar conforto tenis
contexto|convencao|Convidada de casamento|Evite branco no Brasil e em Portugal, confira horário e lugar, e leve algo para os ombros.|Outras culturas têm outras cores reservadas.||casamento convidada festa
contexto|convencao|Entrevista|Um degrau acima do que se usa lá dentro, com uma peça sua para ser lembrada.|Pergunte o dress code; é normal.||entrevista emprego
contexto|convencao|Museu e biblioteca|Sapato silencioso, camada para ar-condicionado e uma textura interessante de perto.|||museu biblioteca universidade
mala|convencao|Mala por matriz|Três partes de cima, duas de baixo e uma terceira peça que combinem entre si dão ao menos doze looks. Vista a mais pesada no trajeto.|||mala viagem mochila capsula
mala|convencao|Cápsula sem lista|Dez peças boas para uma pessoa são inúteis para outra. Comece pelo que você já repete.|||capsula basicos lista
tendencia|editorial|Clássico, onda ou faísca|Clássico some e volta sem susto. Onda muda silhueta por anos. Faísca tem nome engraçado e dura meses.|Ninguém sabe quanto dura. Pergunte se você gostaria da peça sem o nome dela.||tendencia microtendencia dura
tendencia|editorial|Tendência em dose pequena|Prove pelo acessório, pela cor ou por um gesto de styling antes de comprar a peça.|||tendencia discreta experimentar
organizacao|convencao|Cabide virado|Vire todos os cabides para o mesmo lado e desvire quando usar. Em três meses você vê o que dorme.|Peça de outra estação não conta.||esquecida organizar cabide
pratico|convencao|Mistura de metais|Funciona melhor com dois metais em mais de um ponto do corpo, ou com uma peça que já tenha os dois.|||metal prata dourado misturar
pratico|convencao|Bota e barra|Cano e barra terminando na mesma altura criam um degrau estranho. Esconda o cano dentro da calça larga ou deixe um vão claro.|||bota cano barra
pratico|convencao|Colar e decote|Colar repete ou contrasta o desenho do decote; quando quase encosta na gola, atrapalha.|||colar decote gola
pratico|convencao|Escala da bolsa|Bolsa pequena com roupa ampla fica intencional; bolsa grande amolece look formal.|||bolsa tamanho escala
pratico|convencao|Meia aparente|Branca puxa para esportivo e preppy; fina e preta, para noite; colorida, para humor.|||meia
pratico|convencao|Óculos e intenção|Armação grossa vira assunto; fina some; gatinho puxa retrô.|||oculos`;

// nome|em inglês|o que faz|como usar|atenção
const SABER_FORMAS = {
calças: `Reta|straight|cai do quadril sem abrir|aceita qualquer sapato|muito comprida, embola
Skinny|skinny|contorna a perna toda|com peça ampla em cima|jeans grosso limita movimento
Slim|slim|perto da perna, sem colar|alfaiataria casual|confira a coxa sentada
Wide leg|wide leg|larga desde o quadril|blusa justa ou para dentro|precisa de bainha certa
Pantalona|pantalona|muito ampla e fluida|salto ou plataforma escondidos|arrasta em quem é baixa
Flare|flare|justa até o joelho, abre forte|sapato alto e blusa curta|encurtar tira o desenho; peça para refazer a abertura
Bootcut|bootcut|abre de leve para a bota|bota ou bico fino|confunde com reta
Mom|mom|cintura alta, folga no quadril, afina|camiseta para dentro e cinto|cós rígido aperta ao sentar
Boyfriend|boyfriend|folgada e baixa|sapato delicado dá contraste|barra dobrada engrossa a linha
Barrel|barrel leg|curva para fora no joelho|blusa simples|é a silhueta inteira do look
Baggy|baggy|larga de cima a baixo|top curto ou cinto|pesa se o tecido for mole
Cargo|cargo|bolsos na lateral|peça feminina em cima|bolso cheio alarga
Cigarrete|cigarette|estreita, acima do tornozelo|sapatilha, mocassim|pede barra exata
Palazzo|palazzo|enorme desde a cintura|noite e verão|vento
Capri|capri|termina no meio da canela|bico fino, sapatilha|corta a perna, e isso pode ser o charme
Cropped|cropped pants|mostra o tornozelo|bota justa por dentro|confira o vão com a bota
Clochard|paperbag|franze acima do cinto|blusa lisa e justa|soma volume na cintura
Jogger|jogger|punho no tornozelo|tênis ou salto|malha fina marca
Carpenter|carpenter|alça e bolso de trabalho|regata e bota|
Alfaiataria com prega|pleated|dá espaço no quadril|blusa para dentro|prega aberta indica tamanho pequeno
Alfaiataria lisa|flat front|frente plana|dia formal|`,
saias: `Evasê|A-line|abre aos poucos|com quase tudo|
Lápis|pencil|segue até o joelho|fenda ajuda a andar|limita passo
Godê|circle|roda inteira|peça justa em cima|
Plissada|pleated|pregas fixas que mexem|tricô e tênis|passe o mínimo possível
Balonê|bubble|barra presa para dentro|top seco|volume é o assunto
Envelope|wrap|transpassa e amarra|ajusta ao corpo|vento e escada
Assimétrica|asymmetric|barra irregular|sapato simples|
Slip|slip skirt|cetim no viés|tricô pesado ou camiseta|marca costura
Sereia|mermaid|justa e abre embaixo|ocasião|
Reta|straight|cai sem abrir|jeans, dia a dia|
Mini|mini|acima da coxa|casaco longo, bota|meia no frio
Midi|midi|entre joelho e tornozelo|bota que some por baixo|a altura exata muda tudo
Maxi|maxi|até o chão|blusa curta|bainha`,
vestidos: `Slip dress|slip dress|alça fina no viés|camiseta por baixo ou tricô por cima|
Chemise|shirt dress|camisa comprida|cinto ou aberto por cima de calça|
Envelope|wrap dress|cruza e marca a cintura|acomoda busto|ponto de segurança no decote
Tubinho|sheath|reto e perto do corpo|com casaco do mesmo comprimento|
Bodycon|bodycon|malha que cola|jaqueta grande|
Baby doll|babydoll|solto a partir do busto|bota pesada|
Império|empire|costura abaixo do busto|conforto na barriga|
Evasê|A-line|abre da cintura|versátil|
Sereia|mermaid|ajusta e abre|festa|sentar é um evento
Coluna|column|linha reta até o chão|minimalismo|
Trapézio|trapeze|abre desde o ombro|perna de fora|
Corset|corset dress|estrutura no tronco|equilibre com casaco reto|prove sentada
Frente única|halter|prende no pescoço|cabelo preso|sutiã próprio
Assimétrico|asymmetric|um ombro ou barra irregular|um brinco só|
Tomara que caia|strapless|sem alça|blusa por baixo no frio, cinto|barbatana e fita ajudam`,
"partes de cima": `Camiseta|tee|base de tudo|nó, meia barra para dentro ou manga dobrada|
Camisa|shirt|estrutura leve|aberta como casaco|confira o busto
Regata|tank|limpa|sob blazer|
Body|bodysuit|não sai do lugar|cintura baixa ou alta|tronco comprido puxa
Cropped|crop top|acaba na cintura|cintura alta|
Corset|corset|desenha|por cima de camisa|barbatana não pode doer
Cardigã|cardigan|abre ou fecha|fechado como blusa, aberto como camada|botão no busto
Suéter|sweater|volume e calor|sobre os ombros|dobre para guardar
Colete|vest|alfaiataria sem manga|sozinho, sobre manga longa ou sob cardigã|
Transpassada|wrap top|decote V ajustável|acomoda busto|
Peplum|peplum|abre a partir da cintura|calça justa ou flare|camada por cima achata a barra
Drapeada|draped|pregas que disfarçam e desenham|resto liso|`,
"terceiras peças": `Blazer estruturado|structured blazer|ombro firme|com jeans ou malha|
Blazer oversized|oversized blazer|ombro caído de propósito|perna à mostra ou calça seca|manga dobrada mostra intenção
Trench|trench|algodão com cinto|amarre, não afivele|
Sobretudo|overcoat|linha longa|tudo por baixo pode ser simples|
Bomber|bomber|curta com punho|vestido ou alfaiataria|
Biker|biker|zíper diagonal|peça delicada|
Jeans|denim jacket|curta e seca|cor diferente da calça|
Puffer|puffer|volume térmico|calça seca|
Capa|cape|sem manga ou manga ampla|calça justa|bolsa de mão, não de ombro
Parka|parka|comprida com capuz|chuva|
Quimono|kimono jacket|reto e solto|cinto|respeite a peça tradicional
Cropped|cropped jacket|para na cintura|vestido, cintura alta|
Tweed|tweed jacket|textura e forma|jeans e camiseta|`,
"golas e decotes": `V|V-neck|desce e alonga o colo|colar em ponta|
U|scoop|abre o colo|colar curto|
Quadrado|square|linha reta forte|cabelo preso|
Canoa|boat|de ombro a ombro|brinco, sem colar|
Coração|sweetheart|curva dupla|festa|
Ombro a ombro|off-shoulder|ombro de fora|sem camada por cima|
Degagê|cowl|tecido caído|sem colar|
Alta|mock neck|fecha até o pescoço|brinco ou colar longo|
Rolê|turtleneck|dobra sobre si|sob vestido e colete|
Polo|polo collar|esportiva|aberta com colar fino|
Padre|mandarin|gola curta em pé|limpa|
Peter Pan|Peter Pan|arredondada|quebre com couro ou alfaiataria|` };

// nome|tipo|caimento e toque|clima|cuidado|combina com
const SABER_TEC = `Algodão|fibra|macio, amassa|respira, seca devagar|água fria para não encolher|tudo
Linho|fibra|seco e fresco, amassa muito|calor|aceite o amassado|couro, tricô aberto
Seda|fibra|leve, brilho vivo|regula bem|sabão neutro, longe de perfume|lã, jeans
Lã|fibra|elástica, com corpo|aquece mesmo úmida|arejar mais do que lavar|cetim, algodão
Cashmere|fibra|muito macio|leve e quente|tire bolinha com pente|jeans, seda
Mohair|fibra|pelo com brilho|quente|solta fio|cetim, couro
Viscose|fibra|fluida, cai bem|fresca|enfraquece molhada|alfaiataria
Modal|fibra|macio e estável|fresco|fácil|camada de baixo
Lyocell|fibra|fluido e resistente|fresco|fácil|linho, jeans
Poliéster|fibra|estável, pouco amassa|esquenta sem ventilação|seca rápido, guarda cheiro|misturas
Poliamida|fibra|lisa e forte|seca rápido|sem calor alto|esporte com alfaiataria
Elastano|fibra|estica e volta|em pequena parte|calor destrói|malha, jeans
Acrílico|fibra|imita lã|aquece, faz bolinha|sem ferro quente|
Denim|tecido|sarja firme|meia-estação|lave pouco e do avesso|tudo que brilha
Sarja|tecido|diagonal, encorpada|ano todo|fácil|tricô
Gabardine|tecido|fechada, repele um pouco de água|vento|a seco se for lã|tricô
Crepe|tecido|granulado, cai sem marcar|ano todo|vapor|cetim, couro
Cetim|tecido|liso e luminoso|noite, camada|marca água e suor|tricô grosso, moletom
Organza|tecido|transparente e armada|calor, festa|delicada|algodão
Chiffon|tecido|transparente e mole|calor|puxa fio|couro
Tule|tecido|rede leve|festa|rasga|moletom, tricô
Veludo|tecido|pelo que muda com a luz|frio|vapor, nunca ferro direto|cetim, jeans
Cotelê|tecido|canaletas de veludo|frio|do avesso|algodão, lã
Tweed|tecido|grosso e irregular|frio|escovar|jeans, seda
Bouclé|tecido|fio em argola|frio|engancha|couro liso
Jacquard|tecido|desenho tecido|ocasião|a seco|liso
Renda|tecido|vazada|camada|à mão|couro, malha, tricô
Camurça|material|fosca e macia|seco|escova, longe de chuva|jeans, linho
Couro|material|corta vento, molda|meia-estação|hidratar|chiffon, renda, tricô
Sintético tipo couro|material|parecido, menos durável|esquenta|descasca com o tempo|tricô
Tricô|malha|elástico, volumoso|conforme o fio|deitado|cetim, couro
Canelada|malha|estica e contorna|camada|fácil|alfaiataria
Moletom|malha|grosso e macio|conforto|do avesso|blazer, saia de cetim`;

// identidade|família|linhas|roupas|cuidado de leitura
const SABER_KIBBE = `Dramatic|Dramático|vertical longa, ângulo|linhas longas, estrutura, gola em ponta, peça lisa|
Soft Dramatic|Dramático|vertical com curva|drapeado grande, ombro definido, tecido pesado que cai|
Flamboyant Natural|Natural|largura e vertical|forma solta, camada longa, textura|
Soft Natural|Natural|largura com curva|tecido macio, cintura suave, textura leve|
Dramatic Classic|Clássico|equilíbrio puxando para o reto|alfaiataria limpa, detalhe nítido|
Soft Classic|Clássico|equilíbrio puxando para o macio|linha fluida, cintura discreta|
Flamboyant Gamine|Gamine|compacta com ângulo|contraste, recorte, curta e quadrada|
Soft Gamine|Gamine|compacta com curva|peça curta, cintura, detalhe pequeno|
Theatrical Romantic|Romântico|curva com um toque agudo|cintura marcada, detalhe delicado e brilhante|
Romantic|Romântico|curva dupla|tecido que cede, drapeado, ombro redondo|`;
const SABER_KITCH = `Dramatic|ângulo, contraste, escala grande|liso, preto, metal escultural|com Ethereal vira ópera; com Classic, executiva
Natural|linha solta, textura, conforto|linho, couro, madeira|com Romantic fica boho
Classic|simetria, proporção média|alfaiataria, pérola|com Gamine vira preppy
Gamine|curto, gráfico, divertido|poá, gola, contraste|com Dramatic fica punk
Romantic|curva, brilho, volume|cetim, drapeado, flor grande|com Dramatic vira diva
Ingenue|miúdo, redondo, delicado|renda, florzinha, laço|com Dark tons vira dark coquette
Ethereal|longo, fluido, translúcido|chiffon, prata, tom apagado|com Dramatic fica gótico romântico`;
const SABER_UNI = `Natural ou esportivo|praticidade, movimento, pouca cerimônia|jeans, malha, tênis|neutros e terra|esportivo,street
Tradicional|estabilidade, discrição, regra conhecida|camisa, reta, mocassim|marinho, cinza, bege|classico
Elegante|precisão e acabamento|alfaiataria, liso, poucas joias|monocromático|classico,minimal
Romântico|detalhe, leveza, proximidade|fluido, renda, laço|rosa, vinho, creme|romantico
Sensual|corpo como escolha, contraste entre pele e tecido|cetim, justo, decote|preto, vermelho|noite
Criativo|mistura, humor, autoria|estampa, cor, brechó|livre|criativo,boho,retro
Dramático ou urbano|impacto, estrutura, contraste|couro, preto, volume|preto, branco, uma cor|rebelde,street`;

// técnica|o que é|quando|erro comum|teste no look
const SABER_TECN = `Terceira peça|casaco, colete, cardigã ou lenço por cima da base|look parece só roupa|calor|camada
Sanduíche|sapato repete a cor ou o peso da peça de cima|look parece partido|repetir cor que não está em mais nada|sanduiche
Sapato errado|o sapato que ninguém esperava, como coturno com vestido|look certinho demais|sapato errado e desconfortável ao mesmo tempo|sapato
Alto e baixo|uma peça arrumada com uma casual|quebrar a pose|as duas parecerem engano; repita uma cor|hilo
Tom sobre tom|uma família de cor em profundidades diferentes|quer calma e altura visual|tecidos iguais, fica chapado|tonal
Dopamina|cor que te deixa feliz, no volume que você aguentar|dia cinza|forçar cor que não é sua|cor
Camadas|do fino ao grosso, com a de baixo aparecendo|frio ou look chapado|volume embaixo de peça justa|camada
Mistura de textura|liso com áspero, fosco com brilho|todo em uma cor|tudo brilhando|textura
Mistura de estampa|duas estampas que dividem uma cor e têm escalas diferentes|quer personalidade|mesma escala nas duas|estampa
Blocos de cor|duas ou três cores chapadas|quer impacto|mais de três|bloco
Jeans com jeans|lavagens iguais ou bem diferentes|dia fácil|lavagem quase igual|jeans
French tuck|só a frente por dentro|blusa solta com cintura alta|tecido grosso|tuck
Meia barra|um lado por dentro|camisa aberta ou camiseta grande|repuxar botão|tuck
Cinto|marca, divide ou enfeita|blazer, vestido solto, cardigã|cinto no ponto mais desconfortável|cinto
Lenço|pescoço, cabelo, bolsa, cintura ou top|look básico|estampa brigando com outra|lenco
Empilhar joias|vários anéis ou colares de alturas diferentes|base simples|tudo do mesmo tamanho|joias
Vestido com calça|vestido como túnica|vestido curto ou transparente|dois volumes largos|vestcalca
Masculino com feminino|alfaiataria com cetim, renda com bota|quer tensão|50 a 50; deixe um mandar|tensao
Peça protagonista|uma fala, o resto escuta|peça que você nunca sabe usar|duas protagonistas|protagonista
Cor inesperada|rosa com vermelho, marrom com azul, preto com marinho|look previsível|quase iguais sem querer|corines`;

// intenção|como se constrói|cuidado|eixos que puxa
const SABER_INT = `sofisticada|poucos elementos, tecido com peso, sapato fechado|rigidez envelhece; solte um ponto|max-.5,des-.5,dep-.4,cor-.3
intelectual|camada, textura fosca, óculos, tom profundo|fantasia de professora se tudo vier junto|des-.2,cor-.4,ext-.3,dra.1
criativa|uma combinação que exigiu coragem, com resto calmo|três ideias num look só|exp.6,cor.4,sub.3
acessível|cor média, malha, gola aberta|nada afiado perto do rosto|des.4,dra-.4,ext-.3
autoritária|ombro, escuro, linha reta|intimidar pode não ser o objetivo|des-.6,dra.5,flu-.5
profissional|coerente com o lugar, uma peça pessoal|copiar o uniforme alheio|des-.5,ext-.4
sensual|um ponto de pele ou de ajuste, o resto coberto|conforto manda|over-.5,dra.3
misteriosa|escuro, camada, pouco brilho, óculos ou gola|preto chapado; varie textura|cor-.5,dra.4,ext-.1
romântica|movimento, manga, cor suave ou vinho|doce demais; ponha couro ou alfaiataria|flu.6,dra-.3
independente|bolso, sapato que anda, terceira peça|pressa não é desleixo|des.3,sub.3
artística|cor primária, volume estranho, acessório de história|virar vitrine|exp.6,cor.4,ext.3
poderosa|escala, contraste, uma cor inteira|confundir com dureza|dra.6,ext.3,des-.4
elegante|proporção exata, nada sobrando|medo de graça|max-.4,des-.4
despretensiosa|peça boa com sinal de uso, manga dobrada, meio por dentro|desleixo sem peça boa|dep.7,des.4,ext-.3
interessante|um elemento que não combina de primeira e repete algo do look|excesso|exp.5,sub.2
divertida|estampa, cor, acessório com humor|infantil se tudo for|cor.6,ext.4,max.3
rebelde|bota pesada, metal, quebra de regra do lugar|figurino|sub.8,dra.4
feminina|cintura, tecido macio, detalhe perto do rosto|não precisa ser delicada; bota e alfaiataria firmam|flu.4,over-.2`;

// referência|de onde|o que traduzir|como começar com básicos|estéticas próximas
const SABER_REF = `Cher Horowitz|As Patricinhas de Beverly Hills, 1995|conjunto coordenado, xadrez, curto com terceira peça|repita a cor do xadrez no cardigã|clueless,preppy
Blair Waldorf|Gossip Girl|casaco de cor, tiara, colarinho, meia|casaco estruturado e um acessório no cabelo|preppy,classic
Serena van der Woodsen|Gossip Girl|brilho de dia, bota, decote e couro|colete ou jaqueta com algo fluido|boho,itgirl
Rachel Green|Friends|camiseta justa, saia curta, cintura alta|camiseta justa, reta e cardigã|girl90,min90
Carrie Bradshaw|Sex and the City|peça de brechó com sapato caro, contraste sem pedir licença|misture duas épocas e repita uma cor|eclectic,itgirl
Andrea Sachs|O Diabo Veste Prada|camadas, boina, casaco e bota longa|casaco longo, boina e bota|corporate,parisian
Jane Birkin|Londres e Paris, anos 60 e 70|jeans, camiseta, cesta, tricô|flare ou reta com cardigã|frenchgirl,revival70
Carolyn Bessette-Kennedy|Nova York, anos 90|liso, preto, camelo, proporção exata|duas peças lisas e nenhum colar|min90,quietluxury
Audrey Hepburn|cinema dos 50 e 60|gola limpa, preto, sapatilha|manga longa preta com calça curta|classic,parisian
Princesa Diana|anos 80 e 90|moletom com short, blazer com jeans|moletom grande com tênis e óculos|sporty,preppy
Nouvelle vague|cinema francês dos 60|listra, trench, camisa de homem|trench ou sobretudo com manga longa|parisian,mod60
Dolce vita|cinema italiano|vestido preto, lenço, óculos|vestido preto e lenço|italian,retroglam
Clarice Lispector|literatura brasileira, retratos dos 60 e 70|colar forte, maquiagem marcada, liso elegante|preto com uma joia grande|literary,retroglam
Surrealismo|arte dos 20 e 30, Schiaparelli|objeto fora do lugar|um acessório estranho e o resto sóbrio|avant,whimsical
Modernismo brasileiro e Tropicália|arte e música do Brasil|cor chapada, chita, mistura|uma cor quente com verde|tropical,maximal
Brutalismo|arquitetura do pós-guerra|volume, cinza, repetição|cinza e preto com capa ou casaco reto|avant,minimalchic
Paris, Milão, Londres e Nova York|capitais da moda|contenção, acabamento, mistura, praticidade|blazer com jeans; tom sobre tom; coturno com vestido; preto e tênis|parisian,italian,punk,modeloff
Herdeira em galeria de arte|personagem|alfaiataria boa com sapato estranho|pantalona, colete e um acessório escultural|quietluxury,avant
Divorciada na Toscana|personagem|linho, óculos enorme, ouro e tempo livre|vestido solto, lenço e óculos|mediter,italian
Estudante de literatura europeia|personagem|cachecol, tricô, bota gasta, livro|colete, manga longa, flare e cachecol|darkacad,downtown
Balada melancólica americana|clima de música pop cinematográfica|branco ou vermelho, retrô, ouro, flor, estrada|vestido leve com jaqueta|vintagerom,revival70`;

const SABER_CART = `Primavera Clara|claro e quente|pêssego, creme, água|creme e areia|dourado claro|baixo
Primavera Quente|quente e vivo|coral, verde folha, amarelo|camelo, creme|dourado|médio
Primavera Brilhante|vivo, levemente quente|coral forte, turquesa, amarelo|marinho vivo, marfim|dourado polido|alto
Verão Claro|claro e frio|rosa claro, azul bebê, lavanda|cinza claro, branco suave|prata|baixo
Verão Frio|frio e médio|framboesa, azul, malva|marinho, cinza azulado|prata|médio
Verão Suave|apagado e frio|rosa antigo, sálvia fria, ameixa clara|cinza quente, marinho apagado|prata fosca|baixo
Outono Suave|apagado e quente|oliva claro, terracota suave|bege, marrom claro|ouro velho|baixo
Outono Quente|quente e profundo|ferrugem, mostarda, oliva|chocolate, camelo|dourado, cobre|médio
Outono Profundo|escuro e quente|vinho quente, verde floresta, tijolo|café, preto amarronzado|ouro, bronze|alto
Inverno Profundo|escuro e frio|vinho, esmeralda, roxo|preto, grafite|prata, ouro escuro|alto
Inverno Frio|frio e nítido|cobalto, pink, cereja azulada|preto, marinho, branco puro|prata|alto
Inverno Brilhante|vivo e frio|pink, azul elétrico, limão|preto, branco|prata polida|muito alto`;

const SABER_FONTES = {
  gray2014: ['Gray, Schmitt, Strohminger e Kassam. The Science of Style. PLOS ONE, 2014', 'https://doi.org/10.1371/journal.pone.0102772', 1],
  perrett2021: ['Perrett e Sprengelmeyer. Clothing Aesthetics. i-Perception, 2021', 'https://doi.org/10.1177/20416695211053361', 1],
  perrett2023: ['Universidade de St Andrews. The eyes have it, 2023', 'https://news.st-andrews.ac.uk/archive/the-eyes-have-it-2/', 1],
  thompson2011: ['Thompson e Mikellidou. Applying the Helmholtz illusion to fashion. i-Perception, 2011', 'https://doi.org/10.1068/i0405', 1],
  koutsoumpis2021: ['Koutsoumpis, Economou e van der Burg. Helmholtz Versus Haute Couture. Perception, 2021', 'https://doi.org/10.1177/03010066211038158', 1],
  adam2012: ['Adam e Galinsky. Enclothed cognition, 2012', '', 1], burns2019: ['Burns e colegas. Replicação pré-registrada. Journal of Experimental Social Psychology, 2019', 'https://scholarsmine.mst.edu/psysci_facwork/178', 1],
  horton2023: ['Horton, Adam e Galinsky. Evaluating the Evidence for Enclothed Cognition, 2023', 'https://doi.org/10.1177/01461672231182478', 1],
  zuzu: ['Manifesto de Tecido: a moda de Zuzu Angel e a ditadura. UFPel, 2020', 'https://periodicos.ufpel.edu.br/index.php/CLIO/article/view/19033', 1],
  kibbe: ['David Kibbe. Metamorphosis, 1987, e Power of Style, 2025', 'https://www.penguinrandomhouse.com/books/723284/david-kibbes-power-of-style-by-david-kibbe/', 1],
  albers: ['Josef Albers. Interaction of Color, 1963', '', 0], jackson: ['Carole Jackson. Color Me Beautiful, 1980', '', 0], barthes: ['Roland Barthes. Système de la mode, 1967', '', 0], lurie: ['Alison Lurie. The Language of Clothes, 1981', '', 0], barnard: ['Malcolm Barnard. Fashion as Communication, 1996', '', 0],
  fit: ['Fashion History Timeline, FIT', 'https://fashionhistory.fitnyc.edu/', 0], va: ['Victoria and Albert Museum', 'https://www.vam.ac.uk/', 0], met: ['Costume Institute, The Met', 'https://www.metmuseum.org/', 0], kci: ['Kyoto Costume Institute', 'https://www.kci.or.jp/en/', 0], masp: ['MASP, coleção Rhodia', 'https://masp.org.br/', 0] };

const Saber = (() => {
  const lim = t => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), linhas = t => t.trim().split('\n').map(l => l.split('|')), L = s => (s || '').split(',').map(x => x.trim()).filter(Boolean);
  const MOD = { cor: 'Cores', coloracao: 'Coloração pessoal', proporcao: 'Proporção', kibbe: 'Kibbe', kitchener: 'Essências', estilos: 'Sete estilos', esteticas: 'Estéticas', historia: 'História', estilistas: 'Estilistas', semiotica: 'O que a roupa diz', intencao: 'Quero parecer', referencias: 'Referências', formas: 'Modelagens', tecidos: 'Tecidos', tecnicas: 'Truques de styling', pratico: 'Acessórios', contexto: 'Ocasião e clima', mala: 'Mala', cuidado: 'Cuidado', consumo: 'Compras', psicologia: 'Eu e minhas roupas', tendencia: 'Tendências', organizacao: 'Organização' };
  const CONF = { tecnico: 'Conhecimento técnico', ciencia: 'Estudo científico', historia: 'História', convencao: 'Convenção de stylist', metodo: 'Método de interpretação', editorial: 'Opinião editorial', informal: 'Rótulo informal' };
  const ESTETICAS = linhas(SABER_EST).map(a => ({ id: a[0], nome: a[1], fam: a[2], def: a[3], origem: a[4], cores: L(a[5]), silhueta: a[6], tec: L(a[7]), chave: L(a[8]), sapatos: a[9], acess: a[10], est: L(a[11]), basico: a[12], sutil: a[13], rel: L(a[14]), estilo: L(a[15]), evita: L(a[16]) })), E = Object.fromEntries(ESTETICAS.map(e => [e.id, e]));
  const itens = []; const add = (mod, conf, tit, tx, lm = '', fo = '', pal = '', extra = {}) => itens.push({ i: itens.length, mod, conf, tit, tx, lim: lm, fontes: L(fo), pal: lim(tit + ' ' + pal), ...extra });
  linhas(SABER_NOTAS).forEach(a => add(...a));
  ESTETICAS.forEach(e => add('esteticas', 'informal', e.nome, `${e.def} Silhueta ${e.silhueta}. Paleta: ${e.cores.join(', ')}. Nos pés: ${e.sapatos}. Nos detalhes: ${e.acess || 'o que houver'}. Com básicos: ${e.basico}. De leve: ${e.sutil}.`, e.origem, '', e.fam + ' ' + e.chave.join(' '), { est: e.id }));
  for (const [g, t] of Object.entries(SABER_FORMAS)) linhas(t).forEach(a => add('formas', 'convencao', a[0], `${a[2][0].toUpperCase() + a[2].slice(1)}. ${a[3][0].toUpperCase() + a[3].slice(1)}.`, a[4] ? a[4][0].toUpperCase() + a[4].slice(1) + '.' : '', '', g + ' ' + a[1], { grupo: g, en: a[1] }));
  linhas(SABER_TEC).forEach(a => add('tecidos', 'tecnico', a[0], `${a[2][0].toUpperCase() + a[2].slice(1)}. Clima: ${a[3]}. Cuidado: ${a[4]}.${a[5] ? ` Fica bonito perto de ${a[5]}.` : ''}`, '', '', a[1], { grupo: a[1] }));
  linhas(SABER_KIBBE).forEach(a => add('kibbe', 'metodo', a[0], `Família ${a[1]}. Fala de ${a[2]}. Costuma sugerir ${a[3]}.`, 'O livro de 1987 tinha treze tipos; o método atual trabalha com dez. Não se descobre por medida nem por foto, e o app não te classifica.', 'kibbe', 'yin yang vertical curva largura ' + a[1]));
  linhas(SABER_KITCH).forEach(a => add('kitchener', 'metodo', a[0], `Linguagem: ${a[1]}. Aparece em ${a[2]}. Misturada, ${a[3]}.`, 'Sistema associado a John Kitchener, separado do Kibbe apesar dos nomes parecidos. Uma pessoa pode ter várias essências.', '', 'essencia'));
  linhas(SABER_UNI).forEach(a => add('estilos', 'metodo', a[0], `Passa ${a[1]}. Peças: ${a[2]}. Cores: ${a[3]}.`, 'Quase todo mundo mistura dois ou três.', '', 'universal ' + a[4], { estilo: L(a[4]) }));
  const TECN = linhas(SABER_TECN).map(a => ({ nome: a[0], oque: a[1], quando: a[2], erro: a[3], id: a[4] })); TECN.forEach(t => add('tecnicas', 'convencao', t.nome, `${t.oque[0].toUpperCase() + t.oque.slice(1)}. Bom quando: ${t.quando}.`, `Erro comum: ${t.erro}.`, '', t.id));
  const INT = linhas(SABER_INT).map(a => ({ nome: a[0], como: a[1], cuidado: a[2], eixos: Object.fromEntries(L(a[3]).map(x => { const m = x.match(/^([a-z]+)(-?[\d.]+)$/); return [m[1], +m[2]]; })) })); INT.forEach(t => add('intencao', 'editorial', t.nome[0].toUpperCase() + t.nome.slice(1), `${t.como[0].toUpperCase() + t.como.slice(1)}.`, `Cuidado: ${t.cuidado}. A leitura muda com o lugar e com quem olha.`, 'barnard', ''));
  const REF = linhas(SABER_REF).map(a => ({ nome: a[0], de: a[1], traduz: a[2], basico: a[3], est: L(a[4]) })); REF.forEach(t => add('referencias', 'editorial', t.nome, `${t.traduz[0].toUpperCase() + t.traduz.slice(1)}. Para começar: ${t.basico}.`, t.de + '.', '', t.est.join(' ')));
  linhas(SABER_CART).forEach(a => add('coloracao', 'metodo', a[0], `Característica: ${a[1]}. Cores: ${a[2]}. Neutros: ${a[3]}. Metais: ${a[4]}. Contraste: ${a[5]}.`, 'Convenção de uma das escolas de doze estações.', 'jackson', 'cartela'));
  /* ---------- leitura de estética num look ---------- */
  function encaixe(ps, e) { // 0 a 1: quanto o look fala essa língua
    const m = ps.map(Moda.ler); if (!m.length) return 0; const peso = x => /cima|baixo|inteiro|casaco/.test(x.c) ? 1 : x.c === 'calcado' ? .7 : .45, tot = m.reduce((a, x) => a + peso(x), 0); let cor = 0, ch = 0, es = 0, tc = 0, ruim = 0;
    for (const x of m) { const w = peso(x), t = x.t + ' ' + lim(x.p.cor), al = e.cores.includes(x.fam); if (al) cor += w; if (e.chave.some(k => t.includes(lim(k)))) ch += w * 1.25; if (x.estilo.some(k => e.estilo.includes(k))) es += w; if (x.tec.some(k => e.tec.includes(k))) tc += w; if (e.evita.some(k => t.includes(lim(k)))) ruim += w; if (x.est !== 'lisa' && e.est.includes(x.est)) ch += w * .5; else if (x.est !== 'lisa' && x.est !== 'risca') ruim += w * .3; }
    return Math.max(0, Math.min(1, (cor * .32 + Math.min(tot, ch) * .38 + es * .18 + tc * .12) / tot - ruim / tot * .45));
  }
  let media; // uma estética genérica não pode ganhar só porque usa preto: desconta a média dela no armário
  const base = pool => { const k = pool.length + ':' + (pool[0] || {}).id; if (media && media.k === k) return media.v; const v = Object.fromEntries(ESTETICAS.map(e => [e.id, pool.length ? pool.reduce((a, p) => a + encaixe([p], e), 0) / pool.length : 0])); media = { k, v }; return v; };
  const leitura = (ps, pool = [], n = 3) => { const b = base(pool); return ESTETICAS.map(e => { const s = encaixe(ps, e); return { e, s, r: s - b[e.id] * .55 }; }).filter(x => x.s > .4).sort((a, b) => b.r - a.r).slice(0, n); };
  /* ---------- busca ---------- */
  const PARE = new Set('para com uma uns das dos que mais muito como quero parecer sem mas nao por the and look roupa hoje vou estar ficar'.split(' '));
  function busca(q, n = 12, mod) {
    const w = lim(q).split(/[^a-z0-9]+/).filter(x => x.length > 2 && !PARE.has(x)).map(x => x.length > 5 ? x.slice(0, -1) : x); if (!w.length) return itens.filter(x => !mod || x.mod === mod).slice(0, n);
    return itens.filter(x => !mod || x.mod === mod).map(x => { const c = lim(x.tx); let s = 0; for (const k of w) { const t = lim(x.tit); if (t === k) s += 8; if (t.includes(k)) s += 4; if (x.pal.includes(k)) s += 2.4; if (c.includes(k)) s += 1; } return [s, x]; }).filter(x => x[0] > 0).sort((a, b) => b[0] - a[0]).slice(0, n).map(x => x[1]);
  }
  // trecho da biblioteca que vai junto no pedido ao Claude, com o tipo de confiança à vista
  const contexto = (q, max = 1700) => { let r = ''; for (const x of busca(q, 9)) { const l = `- [${CONF[x.conf]}] ${x.tit}: ${x.tx}${x.lim ? ` (${x.lim})` : ''}\n`; if (r.length + l.length > max) break; r += l; } return r && `Notas da biblioteca, use só o que servir e trate método e opinião como tais:\n${r}`; };
  return { MOD, CONF, ESTETICAS, E, itens, INT, REF, TECN, FONTES: SABER_FONTES, encaixe, leitura, busca, contexto, lim, zera: () => media = null };
})();
