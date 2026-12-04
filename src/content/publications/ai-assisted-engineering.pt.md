# A IA pode escrever mais código. A engenharia do sistema continua sendo nossa.

Quando alguém diz que a IA transformou o desenvolvimento de software, quero saber de qual parte está falando. Implementar uma solução? Explorar um desenho de arquitetura? Decidir se o sistema resolve o problema certo?

Essas atividades estão relacionadas, mas automatizar uma delas não resolve as outras. Os agentes podem assumir mais trabalho de implementação e colaborar na análise, no projeto e nos testes. Nós, engenheiros, continuamos responsáveis por decidir o que construir e quais evidências bastam para aceitar o resultado.

Isso muda o trabalho. As responsabilidades continuam lá.

Tenho ressalvas quando descrevem essa mudança como a substituição de quem «bate código». Isso reduz o trabalho de desenvolvimento à digitação, subestima as contribuições possíveis dos agentes e transforma a automação de tarefas em uma afirmação sobre empregos. Para sustentar essa conclusão, precisamos de mais evidências do que uma demonstração impressionante.

A pergunta prática me interessa mais: como usar essas ferramentas mantendo nossas decisões visíveis e obtendo feedback útil?

## Dar às decisões um lugar para ficar

Uma conversa serve para explorar opções. É um lugar frágil para guardar o único registro de uma decisão de arquitetura.

O contexto do modelo é limitado. Uma sessão longa pode ser resumida, compactada ou retomada com informações selecionadas. O resumo pode preservar a conclusão e perder a condição que a justificava. «Usar um cache local» é diferente de «usar um cache local porque esta tela precisa continuar funcionando sem conexão».

O [relato da Anthropic sobre agentes de longa duração](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents) descreve problemas de continuidade entre janelas de contexto e uma abordagem baseada em trabalho incremental e registros persistentes de progresso. Também aponta que a compactação pode deixar instruções pouco claras. É o relato de engenharia de um fornecedor sobre uma configuração específica. Seu alcance é diferente do de uma comparação entre fluxos de desenvolvimento.

Prefiro registrar decisões duradouras em um documento curto e fácil de revisar. Um arquivo `PROJECT_GUIDE.md` pode incluir:

- A finalidade do produto, o escopo atual e as exclusões explícitas.
- Os limites importantes do sistema e as razões das decisões de arquitetura.
- As expectativas de qualidade e os comandos para verificá-las.
- Links para decisões que precisam de uma explicação mais longa.

Na palestra [De la idea al prototipo móvil: Construyendo apps con ayuda de la IA](https://picon.dev/pt/talks/#de-la-idea-al-prototipo-movil), mostro como aplicar um guia de projeto ao construir um protótipo móvel com IA.

O nome do arquivo não tem poder especial. O agente pode não carregá-lo automaticamente. Eu o vincularia às instruções de projeto aceitas pela ferramenta ou o incluiria explicitamente na tarefa. Depois verificaria como o agente o interpretou.

Para cada incremento, eu forneceria os arquivos relevantes e pediria uma descrição breve da mudança pretendida, das restrições e dos casos de aceitação. Ouvir a interpretação do agente ajuda a identificar equívocos cedo. Ainda cabe à implementação demonstrar que atende ao pedido.

A [discussão de Simon Willison sobre engenharia de contexto, de junho de 2025](https://simonwillison.net/2025/Jun/27/context-engineering/), ajuda a formular a questão de quais informações fornecer na próxima etapa do modelo. Minha recomendação é fazer essa seleção de propósito e observar suas consequências.

Markdown por si só não garante que o agente recupere ou siga uma instrução. Enviar todos os documentos em cada tarefa pode aumentar o contexto e o custo. A recuperação seletiva pode reduzir a entrada, mas manter documentos, recuperá-los e corrigir erros também consome recursos. Uma alegação de economia exige medir a tarefa inteira.

## Especificar o próximo comportamento

Imagine uma tela de busca em um aplicativo móvel. O exemplo é hipotético.

A história poderia ser: «Como usuário, quero pesquisar os itens salvos para encontrar um item sem percorrer toda a coleção». Para o primeiro incremento, o escopo é a busca local nos itens existentes. A busca remota e as mudanças na persistência ficam de fora.

Antes da implementação, eu explicitaria os casos de aceitação:

- Uma consulta com correspondências exibe os itens esperados.
- Uma consulta sem correspondências exibe o estado de resultado vazio.
- Limpar a consulta restaura a coleção completa.
- Se a filtragem for assíncrona, um resultado antigo não pode sobrescrever o resultado de uma consulta mais recente.

Esses casos levantam uma questão técnica: a filtragem precisa mesmo ser assíncrona? O agente pode ajudar nessa decisão. O volume esperado de dados e os requisitos de resposta orientam a escolha. Um modelo de projeto que prevê concorrência não basta para justificá-la.

Para esse exemplo, eu poderia escolher fluxo unidirecional de dados, estados explícitos de interface e separação entre filtragem e renderização. Isso facilita examinar as transições de estado. Outro sistema pode justificar uma estrutura diferente. A escolha de engenharia tem uma finalidade.

O guia do projeto deve preservar essa finalidade. As notas da funcionalidade devem explicar o comportamento e as novas decisões. Não precisam reproduzir toda a arquitetura.

Depois do incremento, eu examinaria o diff, executaria as verificações relevantes e usaria a tela. Se o agente reescrevesse a persistência fora do escopo, os testes passarem não justificaria a ampliação. Se o estado vazio estivesse visualmente correto, mas a busca consultasse o campo errado, uma captura de tela também não demonstraria que a implementação está correta.

## Submeter a geração à verificação

A saída do agente é probabilística. A aceitação deve depender de evidências que possamos examinar e, quando viável, reproduzir.

Um comando local pode verificar formatação, executar análise estática, compilar e rodar testes específicos. Cada verificação responde a uma pergunta. O formatador verifica convenções. O compilador verifica regras da linguagem e dos tipos. Os testes avaliam comportamentos escolhidos sob condições específicas. Ainda precisamos decidir se escolhemos o comportamento certo para o produto.

Uma verificação controlada exige entradas controladas. As versões das ferramentas, os dados de teste e as condições de execução importam. Testes que dependem de tempo, dispositivos, redes ou serviços externos podem ser instáveis. Chamar a suíte de determinística não a torna determinística.

Até uma verificação perfeitamente repetível pode verificar a coisa errada. Um teste de busca pode confirmar que algum resultado aparece sem conferir qual. Um teste gerado pode reproduzir fielmente o equívoco da implementação gerada. Eu compararia a asserção com o caso de aceitação e escolheria exemplos deliberadamente, incluindo uma falha.

Executar o aplicativo acrescenta outra evidência: o comportamento faz sentido na interface real? Quando o desempenho importa, defina como medi-lo antes de declarar sucesso. Especifique dispositivo, conjunto de dados, cenário e limite aceitável. Uma impressão de rapidez é feedback útil. Para obter um resultado de latência, é preciso medir.

Hooks podem facilitar verificações locais e detectar erros mais cedo. A cobertura depende do que os aciona e da possibilidade de ignorá-los. Quando a equipe precisa impor uma regra, as verificações no servidor e as proteções do repositório exigem configuração própria.

O engenheiro ainda decide se a evidência sustenta a aceitação, a revisão ou a rejeição. O agente pode ajudar a reuni-la. Anunciar sucesso não torna completa uma suíte incompleta.

## A documentação precisa justificar sua manutenção

Fico cético quando uma mudança pequena exige uma longa sequência de documentos gerados antes que alguém possa ver o comportamento funcionando. Cada documento precisa ser revisado, conciliado com os demais e mantido atualizado. Gerar texto a baixo custo não reduz automaticamente o custo de entendê-lo.

A crítica é sobre proporção e frequência do feedback. Desenvolvimento orientado por especificações tem vários significados. Na [análise de Kiro, spec-kit e Tessl em 2025](https://www.martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html), Birgitta Böckeler distingue abordagens que escrevem a especificação primeiro, que a mantêm durante a manutenção ou que a tratam como fonte primária. Essas diferenças importam ao discutir custo e controle.

Na [crítica a fluxos com documentação excessiva](https://marmelab.com/blog/2025/11/12/spec-driven-development-waterfall-strikes-back.html), François Zaninotto apresenta exemplos sobre custo de revisão e cumprimento de instruções. São casos que merecem investigação. Por si sós, não demonstram que especificações produzam resultados piores em geral.

Uma especificação incremental pode favorecer o feedback rápido. Os [princípios ágeis](https://agilemanifesto.org/principles.html) enfatizam entregas frequentes de software funcionando, excelência técnica e adaptação. Um caso curto de aceitação pode servir a esses objetivos, assim como um projeto detalhado quando o risco o justifica.

Especificações mais rigorosas podem ser valiosas para restrições de segurança, trabalho regulado, interfaces públicas, compatibilidade em migrações e coordenação entre equipes. Nesses cenários, um guia conciso serve de entrada para os detalhes necessários.

Meu critério para um documento é prático: que decisão, implementação ou verificação ele apoia? Quem vai mantê-lo? Eu preservaria a explicação de uma restrição de compatibilidade, mesmo que ocupasse várias páginas. Removeria trechos repetidos que não mudam uma decisão nem ajudam a avaliar o trabalho.

A [coleção de habilidades de engenharia de Matt Pocock](https://github.com/mattpocock/skills) é outro exemplo de orientações organizadas em partes adaptáveis e combináveis. Vejo valor nessa direção. Os objetivos declarados da coleção, por si sós, não demonstram vantagem sobre outro fluxo de trabalho.

## Tornar explícita a decisão de aceitar

Mesmo um incremento pequeno pode conter uma premissa errada. A vantagem é ter uma oportunidade mais cedo e mais delimitada de descobri-la.

O ciclo que proponho é simples: definir o próximo comportamento, fornecer o contexto necessário, conferir a interpretação, examinar a mudança, reunir evidências e decidir se o resultado é aceitável. Quando uma decisão mudar, atualize a orientação persistente. Se a revisão se tornar difícil de administrar, reduza o incremento ou melhore as verificações antes de pedir mais ao agente.

Essa abordagem tem limites. Depende do conhecimento do engenheiro, da qualidade das evidências e do custo de manter as orientações atualizadas. Este artigo apresenta uma posição de trabalho. Demonstrar ganho de produtividade exigiria tarefas comparáveis e contabilização de revisão, retrabalho, defeitos e manutenção, além do tempo de geração.

Sinto-me à vontade para delegar mais quando consigo explicar o que foi pedido, o que mudou e por que as evidências justificam aceitar o resultado. É esse o critério de engenharia que quero levar para o desenvolvimento assistido por IA.

Quais decisões do seu fluxo de trabalho continuam visíveis depois da conversa? Que evidências mostram que o agente as respeitou?

---

Nota de autoria: O rascunho inicial foi gerado com assistência de IA a partir dos argumentos de Armando Picón e de uma revisão das fontes. Armando revisou o artigo original e aprovou sua publicação. As traduções para espanhol e português foram feitas com assistência de IA. O exemplo móvel é hipotético.
