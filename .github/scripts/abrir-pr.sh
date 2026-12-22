#!/usr/bin/env bash
# Abre o PR de um post novo escrito pela automação.
# Usado por escrever-post.yml e traduzir-post.yml, depois que o Claude escreveu os arquivos.
#
# Espera:
#   ISSUE     número da Issue de origem (o PR fecha ela no merge)
#   GH_TOKEN  token com contents: write e pull-requests: write
#   .automacao/pr.md  corpo do PR escrito pelo Claude (opcional)
set -euo pipefail

# Só aceita arquivos NOVOS em src/content/blog/{pt,en}/.
# Barra o PR se algum arquivo já versionado mudou ou se apareceu outro arquivo em src/.
# Arquivos soltos fora de src/ (ex.: da própria action) são ignorados: o commit só leva os 2 posts.
mudancas=$(git status --porcelain --untracked-files=all)
alterados=$(printf '%s\n' "$mudancas" | grep -vE '^\?\? ' | grep . || true)
estranhos=$(printf '%s\n' "$mudancas" | grep -E '^\?\? src/' | grep -vE '^\?\? src/content/blog/(pt|en)/[a-z0-9-]+\.md$' || true)
if [ -n "$alterados$estranhos" ]; then
  echo "::error::Mudanças fora do esperado (só posts novos em src/content/blog/pt|en):"
  printf '%s\n' "$alterados" "$estranhos" | grep .
  exit 1
fi
mudancas=$(printf '%s\n' "$mudancas" | grep -E '^\?\? src/content/blog/' || true)
if [ -z "$mudancas" ]; then
  echo "::error::O Claude não criou nenhum post."
  exit 1
fi

pt=$(printf '%s\n' "$mudancas" | sed -n 's#^?? \(src/content/blog/pt/.*\.md\)$#\1#p')
en=$(printf '%s\n' "$mudancas" | sed -n 's#^?? \(src/content/blog/en/.*\.md\)$#\1#p')
if [ "$(printf '%s\n' "$pt" | grep -c .)" -ne 1 ] || [ "$(printf '%s\n' "$en" | grep -c .)" -ne 1 ]; then
  echo "::error::Esperava exatamente 1 post em pt/ e 1 em en/. Veio:"
  printf '%s\n' "$mudancas"
  exit 1
fi

slug=$(basename "$pt" .md)
titulo=$(sed -n 's/^title:[[:space:]]*//p' "$pt" | head -1 | sed -E "s/^['\"]//; s/['\"]$//")
branch="post/$slug"

git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git switch -c "$branch"
git add "$pt" "$en"
git commit -q -m "post: $titulo"
git push -q -u origin "$branch"

corpo=.automacao/pr-final.md
{
  [ -f .automacao/pr.md ] && cat .automacao/pr.md && echo
  echo "---"
  echo "- PT: \`$pt\`"
  echo "- EN: \`$en\`"
  echo
  echo "Revise aqui. Para pedir ajustes, comente \`@claude ...\` neste PR. O merge publica o post."
  echo
  echo "Closes #$ISSUE"
} > "$corpo"

url=$(gh pr create --base main --head "$branch" --title "post: $titulo" --body-file "$corpo")
gh issue comment "$ISSUE" --body "PR aberto: $url"
echo "PR: $url"
