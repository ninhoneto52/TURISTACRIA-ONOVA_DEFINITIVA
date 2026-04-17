# CFA - Rodovias

Aplicativo em React/Vite para registro técnico de fauna atropelada em rodovias federais.

## O que já está pronto
- interface moderna com visual institucional
- fluxo em 3 páginas: Registro manual, Parâmetros e Captura automática
- uso de GPS no navegador
- estrutura preparada para inferência de dados viários com base SNV
- salvamento local no navegador
- histórico de ocorrências
- botões visuais para PDF, Excel e KMZ

## Lógica oficial do sistema
A **base SNV do DNIT** deve ser tratada como a **fonte oficial de referência viária**.

O aplicativo deve usar a **localização GPS** para inferir o **trecho rodoviário federal mais próximo** e o **km SNV**, preenchendo automaticamente:
- Código SNV
- Trecho SNV
- Km SNV
- Município
- UF
- Rodovia
- Sentido

Quando o GPS não estiver disponível ou não houver correspondência confiável, esses campos devem permanecer com **edição manual liberada**.

## Importante
Neste pacote, a função `inferSnvFromGps()` está em modo **simulado** para demonstração.

Para produção real, substitua essa função por uma consulta à base georreferenciada oficial do SNV/DNIT.

Arquivo principal:
- `src/App.tsx`

Trecho a adaptar:
- `inferSnvFromGps(latitude, longitude)`

## Como rodar localmente
```bash
npm install
npm run dev
```

## Como gerar build
```bash
npm install
npm run build
```

## Como publicar no GitHub
1. Crie um repositório no GitHub.
2. Extraia este pacote.
3. No terminal, dentro da pasta do projeto, execute:

```bash
git init
git add .
git commit -m "Primeira versão do CFA - Rodovias"
git branch -M main
git remote add origin SEU_LINK_DO_REPOSITORIO
git push -u origin main
```

## Próximas versões
### Versão 1
- interface moderna
- fotos em JPG
- GPS automático
- UTM automática
- salvar registros
- exportar KMZ/PDF/Excel

### Versão 2
- integração com base SNV
- cálculo automático do km
- preenchimento automático de rodovia/UF/município

### Versão 3
- modo offline forte
- mapa
- sincronização externa
- publicação como app instalável
