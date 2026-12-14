// Idiomas do painel. A chave é o próprio texto em português; {x} marca um valor que entra no meio.
// Português é o padrão: chave sem tradução aparece em português.

export const LANGS = { pt: 'pt-BR', en: 'en-US', es: 'es-ES' };
export const LANG_NAMES = { pt: 'Português', en: 'English', es: 'Español' };

const EN = {
  'nunca': 'never',
  'agora': 'just now',
  'há {n} min': '{n} min ago',
  'há {n} h': '{n} h ago',
  'há {n} dias': '{n} days ago',
  'Válido': 'Valid',
  'Verificando': 'Checking',
  'Corrompido': 'Corrupted',
  'corrompido': 'corrupted',
  'Atrasado': 'Overdue',
  'nenhum backup': 'no backups',
  'Nenhum ainda': 'None yet',
  'Copiado': 'Copied',
  'código aberto (MIT)': 'open source (MIT)',
  'feito por': 'made by',
  'Idioma': 'Language',
  'Sair': 'Sign out',
  'Entrar': 'Sign in',
  'Entre com a senha do painel.': 'Sign in with the panel password.',
  'Senha': 'Password',
  'Clientes': 'Clients',
  '‹ Clientes': '‹ Clients',
  '{n} de {keep}': '{n} of {keep}',
  'Os backups de cada sistema chegam aqui, são conferidos e ficam guardados.': 'Backups from each system arrive here, get checked and are kept.',
  '{n} em alerta': '{n} with alerts',
  'Todos em dia': 'All up to date',
  'Backups guardados': 'Backups kept',
  'Disco': 'Disk',
  '{used} de {total} · {free} livres': '{used} of {total} · {free} free',
  'Todos os clientes': 'All clients',
  'Cliente': 'Client',
  'Backups': 'Backups',
  'Espaço': 'Space',
  'Último backup': 'Last backup',
  'Nenhum cliente ainda. Crie o primeiro abaixo.': 'No clients yet. Create the first one below.',
  'Novo cliente': 'New client',
  'Cada cliente recebe um token próprio e um prompt pronto para conectar o sistema.': 'Each client gets its own token and a ready-made prompt to connect the system.',
  'Nome': 'Name',
  'Ex.: Loja virtual': 'E.g. Online store',
  'Manter os últimos': 'Keep the last',
  'Criar cliente': 'Create client',
  'Conectar o sistema': 'Connect the system',
  'Não dá para mostrar o token atual: o {secret} mudou ou não está definido (o token continua funcionando). Defina um {secret} fixo e gere um novo token para ver o token e o prompt. O antigo para de funcionar.':
    'The current token can\'t be shown: {secret} changed or isn\'t set (the token still works). Set a fixed {secret} and generate a new token to see the token and the prompt. The old one stops working.',
  'Gerar um novo token? O atual para de funcionar na hora.': 'Generate a new token? The current one stops working right away.',
  'Gerar token': 'Generate token',
  'Cole o prompt no agente (Claude Code, Codex…) aberto no projeto do cliente. Ele já leva o token.': 'Paste the prompt into the agent (Claude Code, Codex…) open in the client\'s project. It already includes the token.',
  'Prompt para o projeto do cliente': 'Prompt for the client\'s project',
  'Token': 'Token',
  'Copiar': 'Copy',
  'Copiar prompt': 'Copy prompt',
  'Testar com curl': 'Test with curl',
  'Para mandar um arquivo pequeno na mão (até 1 minuto de envio):': 'To send a small file by hand (up to 1 minute of upload):',
  'Guardar só os últimos {keep} vai apagar 1 backup agora:': 'Keeping only the last {keep} will delete 1 backup now:',
  'Guardar só os últimos {keep} vai apagar {n} backups agora:': 'Keeping only the last {keep} will delete {n} backups now:',
  'Apagar {n} e salvar': 'Delete {n} and save',
  'Cancelar': 'Cancel',
  'Baixar': 'Download',
  'Excluir este backup? Não dá para desfazer.': 'Delete this backup? This can\'t be undone.',
  'Excluir': 'Delete',
  '{received} de {size} ({pct}%)': '{received} of {size} ({pct}%)',
  'Guarda os últimos {keep} backups válidos e apaga os mais antigos sozinho.': 'Keeps the last {keep} valid backups and deletes older ones on its own.',
  'Nenhum': 'None',
  'Ainda não chegou nada.': 'Nothing has arrived yet.',
  '1 arquivo guardado': '1 file kept',
  '{n} arquivos guardados': '{n} files kept',
  'Somando todos os backups': 'All backups combined',
  'Recebendo agora': 'Receiving now',
  'Cada arquivo é conferido assim que chega. Corrompido não conta para a guarda.': 'Each file is checked as soon as it arrives. Corrupted files don\'t count toward retention.',
  'Arquivo': 'File',
  'Recebido em': 'Received',
  'Tamanho': 'Size',
  'Status': 'Status',
  'Nenhum backup recebido ainda.': 'No backups received yet.',
  'Configuração': 'Settings',
  '(atual: {keep})': '(current: {keep})',
  'Alertar após (horas)': 'Alert after (hours)',
  'Salvar': 'Save',
  'Quando chega um backup novo e válido, os que passam desse número são apagados, do mais antigo para o mais novo. Diminuir o número apaga os excedentes na hora, depois de você confirmar quais saem.':
    'When a new valid backup arrives, those beyond this number are deleted, oldest first. Lowering the number deletes the extras right away, after you confirm which ones go.',
  'Sem backup válido por mais horas que isso, o cliente entra em alerta no painel e no /status. Vazio usa o padrão de {h} h; aumente para quem pode ficar dias sem enviar, como um PC desligado no fim de semana.':
    'With no valid backup for longer than this, the client goes into alert on the panel and on /status. Empty uses the default of {h} h; raise it for systems that can go days without sending, like a PC turned off over the weekend.',
  'Zona de perigo': 'Danger zone',
  'Gerar novo token': 'Generate new token',
  'O sistema fica desconectado até receber o novo.': 'The system stays disconnected until it gets the new one.',
  'Excluir o cliente e TODOS os backups dele?': 'Delete the client and ALL of its backups?',
  'Para excluir o cliente e todos os backups, digite {id}': 'To delete the client and all backups, type {id}',
  'Excluir cliente': 'Delete client',
  'Erro': 'Error',
  'Voltar para os clientes ›': 'Back to clients ›',
  // Mensagens que vêm do servidor e do store.
  'Muitas tentativas. Espere 15 minutos.': 'Too many attempts. Wait 15 minutes.',
  'Senha incorreta.': 'Wrong password.',
  'Sessão expirada. Entre de novo.': 'Session expired. Sign in again.',
  'Origem não permitida.': 'Origin not allowed.',
  'Página não encontrada.': 'Page not found.',
  'Erro interno.': 'Internal error.',
  'Backup não encontrado.': 'Backup not found.',
  'Cliente não encontrado.': 'Client not found.',
  'Cliente inválido.': 'Invalid client.',
  'Arquivo inválido.': 'Invalid file.',
  'Corpo da requisição grande demais.': 'Request body too large.',
  'A retenção precisa ser um número entre 1 e 1000.': 'Retention must be a number between 1 and 1000.',
  'O alerta precisa ser um número de horas entre 1 e 8760, ou vazio para o padrão.': 'The alert must be a number of hours between 1 and 8760, or empty for the default.',
  'Informe o nome do cliente.': 'Enter the client\'s name.',
  'Para excluir, digite exatamente "{id}".': 'To delete, type exactly "{id}".',
  'último backup corrompido': 'last backup corrupted',
  'sem backup válido há mais de {h} h': 'no valid backup for more than {h} h',
  'nenhum backup válido em {h} h': 'no valid backup in {h} h',
};

const ES = {
  'nunca': 'nunca',
  'agora': 'ahora',
  'há {n} min': 'hace {n} min',
  'há {n} h': 'hace {n} h',
  'há {n} dias': 'hace {n} días',
  'Válido': 'Válido',
  'Verificando': 'Verificando',
  'Corrompido': 'Dañado',
  'corrompido': 'dañado',
  'Atrasado': 'Atrasado',
  'nenhum backup': 'ningún backup',
  'Nenhum ainda': 'Ninguno aún',
  'Copiado': 'Copiado',
  'código aberto (MIT)': 'código abierto (MIT)',
  'feito por': 'hecho por',
  'Idioma': 'Idioma',
  'Sair': 'Salir',
  'Entrar': 'Entrar',
  'Entre com a senha do painel.': 'Entra con la contraseña del panel.',
  'Senha': 'Contraseña',
  'Clientes': 'Clientes',
  '‹ Clientes': '‹ Clientes',
  '{n} de {keep}': '{n} de {keep}',
  'Os backups de cada sistema chegam aqui, são conferidos e ficam guardados.': 'Los backups de cada sistema llegan aquí, se verifican y quedan guardados.',
  '{n} em alerta': '{n} en alerta',
  'Todos em dia': 'Todos al día',
  'Backups guardados': 'Backups guardados',
  'Disco': 'Disco',
  '{used} de {total} · {free} livres': '{used} de {total} · {free} libres',
  'Todos os clientes': 'Todos los clientes',
  'Cliente': 'Cliente',
  'Backups': 'Backups',
  'Espaço': 'Espacio',
  'Último backup': 'Último backup',
  'Nenhum cliente ainda. Crie o primeiro abaixo.': 'Aún no hay clientes. Crea el primero abajo.',
  'Novo cliente': 'Nuevo cliente',
  'Cada cliente recebe um token próprio e um prompt pronto para conectar o sistema.': 'Cada cliente recibe su propio token y un prompt listo para conectar el sistema.',
  'Nome': 'Nombre',
  'Ex.: Loja virtual': 'Ej.: Tienda online',
  'Manter os últimos': 'Guardar los últimos',
  'Criar cliente': 'Crear cliente',
  'Conectar o sistema': 'Conectar el sistema',
  'Não dá para mostrar o token atual: o {secret} mudou ou não está definido (o token continua funcionando). Defina um {secret} fixo e gere um novo token para ver o token e o prompt. O antigo para de funcionar.':
    'No se puede mostrar el token actual: {secret} cambió o no está definido (el token sigue funcionando). Define un {secret} fijo y genera un token nuevo para ver el token y el prompt. El anterior deja de funcionar.',
  'Gerar um novo token? O atual para de funcionar na hora.': '¿Generar un token nuevo? El actual deja de funcionar al instante.',
  'Gerar token': 'Generar token',
  'Cole o prompt no agente (Claude Code, Codex…) aberto no projeto do cliente. Ele já leva o token.': 'Pega el prompt en el agente (Claude Code, Codex…) abierto en el proyecto del cliente. Ya incluye el token.',
  'Prompt para o projeto do cliente': 'Prompt para el proyecto del cliente',
  'Token': 'Token',
  'Copiar': 'Copiar',
  'Copiar prompt': 'Copiar prompt',
  'Testar com curl': 'Probar con curl',
  'Para mandar um arquivo pequeno na mão (até 1 minuto de envio):': 'Para enviar un archivo pequeño a mano (hasta 1 minuto de envío):',
  'Guardar só os últimos {keep} vai apagar 1 backup agora:': 'Guardar solo los últimos {keep} borrará 1 backup ahora:',
  'Guardar só os últimos {keep} vai apagar {n} backups agora:': 'Guardar solo los últimos {keep} borrará {n} backups ahora:',
  'Apagar {n} e salvar': 'Borrar {n} y guardar',
  'Cancelar': 'Cancelar',
  'Baixar': 'Descargar',
  'Excluir este backup? Não dá para desfazer.': '¿Eliminar este backup? No se puede deshacer.',
  'Excluir': 'Eliminar',
  '{received} de {size} ({pct}%)': '{received} de {size} ({pct}%)',
  'Guarda os últimos {keep} backups válidos e apaga os mais antigos sozinho.': 'Guarda los últimos {keep} backups válidos y borra los más antiguos automáticamente.',
  'Nenhum': 'Ninguno',
  'Ainda não chegou nada.': 'Aún no ha llegado nada.',
  '1 arquivo guardado': '1 archivo guardado',
  '{n} arquivos guardados': '{n} archivos guardados',
  'Somando todos os backups': 'Sumando todos los backups',
  'Recebendo agora': 'Recibiendo ahora',
  'Cada arquivo é conferido assim que chega. Corrompido não conta para a guarda.': 'Cada archivo se verifica en cuanto llega. Los dañados no cuentan para la retención.',
  'Arquivo': 'Archivo',
  'Recebido em': 'Recibido el',
  'Tamanho': 'Tamaño',
  'Status': 'Estado',
  'Nenhum backup recebido ainda.': 'Aún no se ha recibido ningún backup.',
  'Configuração': 'Configuración',
  '(atual: {keep})': '(actual: {keep})',
  'Alertar após (horas)': 'Alertar tras (horas)',
  'Salvar': 'Guardar',
  'Quando chega um backup novo e válido, os que passam desse número são apagados, do mais antigo para o mais novo. Diminuir o número apaga os excedentes na hora, depois de você confirmar quais saem.':
    'Cuando llega un backup nuevo y válido, los que pasan de este número se borran, del más antiguo al más nuevo. Bajar el número borra los sobrantes al instante, después de que confirmes cuáles salen.',
  'Sem backup válido por mais horas que isso, o cliente entra em alerta no painel e no /status. Vazio usa o padrão de {h} h; aumente para quem pode ficar dias sem enviar, como um PC desligado no fim de semana.':
    'Sin backup válido por más horas que esto, el cliente entra en alerta en el panel y en /status. Vacío usa el valor por defecto de {h} h; súbelo para quien puede pasar días sin enviar, como un PC apagado el fin de semana.',
  'Zona de perigo': 'Zona de peligro',
  'Gerar novo token': 'Generar token nuevo',
  'O sistema fica desconectado até receber o novo.': 'El sistema queda desconectado hasta recibir el nuevo.',
  'Excluir o cliente e TODOS os backups dele?': '¿Eliminar el cliente y TODOS sus backups?',
  'Para excluir o cliente e todos os backups, digite {id}': 'Para eliminar el cliente y todos los backups, escribe {id}',
  'Excluir cliente': 'Eliminar cliente',
  'Erro': 'Error',
  'Voltar para os clientes ›': 'Volver a los clientes ›',
  'Muitas tentativas. Espere 15 minutos.': 'Demasiados intentos. Espera 15 minutos.',
  'Senha incorreta.': 'Contraseña incorrecta.',
  'Sessão expirada. Entre de novo.': 'Sesión expirada. Entra de nuevo.',
  'Origem não permitida.': 'Origen no permitido.',
  'Página não encontrada.': 'Página no encontrada.',
  'Erro interno.': 'Error interno.',
  'Backup não encontrado.': 'Backup no encontrado.',
  'Cliente não encontrado.': 'Cliente no encontrado.',
  'Cliente inválido.': 'Cliente no válido.',
  'Arquivo inválido.': 'Archivo no válido.',
  'Corpo da requisição grande demais.': 'Cuerpo de la solicitud demasiado grande.',
  'A retenção precisa ser um número entre 1 e 1000.': 'La retención debe ser un número entre 1 y 1000.',
  'O alerta precisa ser um número de horas entre 1 e 8760, ou vazio para o padrão.': 'La alerta debe ser un número de horas entre 1 y 8760, o vacío para el valor por defecto.',
  'Informe o nome do cliente.': 'Indica el nombre del cliente.',
  'Para excluir, digite exatamente "{id}".': 'Para eliminar, escribe exactamente "{id}".',
  'último backup corrompido': 'último backup dañado',
  'sem backup válido há mais de {h} h': 'sin backup válido desde hace más de {h} h',
  'nenhum backup válido em {h} h': 'ningún backup válido en {h} h',
};

export const DICT = { en: EN, es: ES };

const fill = (s, params) => s.replace(/\{(\w+)\}/g, (all, k) => (k in params ? params[k] : all));

// Mensagens prontas do servidor ("sem backup válido há mais de 26 h") também são traduzidas:
// sem chave exata, tenta as chaves com {x} como padrão.
export const has = (lang, key) => Object.hasOwn(DICT[lang], key) || PATTERNS.some((p) => p.re.test(key));
const PATTERNS = Object.keys(EN).filter((k) => k.includes('{')).map((k) => {
  const names = [];
  const src = k.replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\\?\{(\w+)\\?\}/g, (_, n) => { names.push(n); return '(.+?)'; });
  return { key: k, names, re: new RegExp(`^${src}$`) };
}).sort((a, b) => b.key.replace(/\{\w+\}/g, '').length - a.key.replace(/\{\w+\}/g, '').length); // o mais específico primeiro

export function t(lang, key, params = {}) {
  const dict = Object.hasOwn(DICT, lang) ? DICT[lang] : null;
  if (!dict) return fill(key, params);
  if (Object.hasOwn(dict, key)) return fill(dict[key], params);
  for (const p of PATTERNS) {
    const m = p.re.exec(key);
    if (m) return fill(dict[p.key], Object.fromEntries(p.names.map((n, i) => [n, m[i + 1]])));
  }
  return fill(key, params);
}

// Cookie "lang" (escolhido no rodapé) vale mais; senão, o primeiro idioma do navegador que existe aqui.
export function pickLang(req, cookies) {
  if (Object.hasOwn(LANGS, cookies.lang ?? "")) return cookies.lang;
  for (const part of String(req.headers['accept-language'] || '').split(',')) {
    const code = part.trim().slice(0, 2).toLowerCase();
    if (Object.hasOwn(LANGS, code)) return code;
  }
  return 'pt';
}
